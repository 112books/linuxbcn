<?php
/**
 * Gestor del formulari de contacte de linuxbcn.com.
 * Envia un avis intern i una confirmacio HTML al visitant. No desa PII ni IPs.
 * Endpoint: POST /formulari/enviar.php
 */
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

// Funcions compartides amb token.php (client_ip, form_secret, valid_form_token, spam_score)
require_once __DIR__ . '/_comu.php';

function out($code, $data) {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function rate_limited() {
    $ip = client_ip();
    if ($ip === '') return false;
    $dir = sys_get_temp_dir() . '/lbcn-form';
    if (!is_dir($dir)) @mkdir($dir, 0700, true);
    if (!is_dir($dir)) return false;
    $file = $dir . '/' . hash('sha256', $ip);
    $now  = time();
    $hits = array();
    if (is_file($file)) {
        $data = json_decode((string)@file_get_contents($file), true);
        if (is_array($data)) {
            foreach ($data as $t) { if (is_int($t) && $t > $now - 3600) $hits[] = $t; }
        }
    }
    if ($hits && ($now - max($hits)) < 20) return true;   // minim 20s entre enviaments
    if (count($hits) >= 5) return true;                    // maxim 5 per hora
    $hits[] = $now;
    @file_put_contents($file, json_encode($hits), LOCK_EX);
    return false;
}

function email_frame($lang, $title, $intro, $rows, $missatge, $legal) {
    $logo = '<span style="font-family:Helvetica,Arial,sans-serif;font-size:22px;font-weight:700;letter-spacing:-0.6px;color:#111110;">Linux<span style="color:#d4600a;">BCN</span></span>';
    $tag  = '<div style="font-family:Menlo,Consolas,monospace;font-size:11px;color:#6f6f6a;margin-top:5px;">' . ($lang === 'en' ? 'Tailored digital solutions' : 'Solucions digitals a mida') . '</div>';
    $msgLabel = $lang === 'en' ? 'Message' : 'Missatge';
    $h  = '<!DOCTYPE html><html lang="' . $lang . '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>';
    $h .= '<body style="margin:0;padding:0;background:#fdf6ef;">';
    $h .= '<div style="max-width:600px;margin:0 auto;padding:24px 20px;font-family:Helvetica,Arial,sans-serif;">';
    $h .= '<div style="border-top:4px solid #d4600a;padding:18px 0 10px;">' . $logo . $tag . '</div>';
    $h .= '<h1 style="font-size:18px;font-weight:700;color:#111110;margin:18px 0 6px;">' . $title . '</h1>';
    if ($intro !== '') $h .= '<p style="color:#555550;font-size:14px;line-height:1.6;margin:0 0 10px;">' . $intro . '</p>';
    $h .= '<table role="presentation" style="width:100%;border-collapse:collapse;margin-top:6px;">' . $rows . '</table>';
    if ($missatge !== '') {
        $h .= '<div style="margin-top:18px;"><div style="color:#6f6f6a;font-size:13px;margin-bottom:5px;">' . $msgLabel . '</div>';
        $h .= '<div style="white-space:pre-wrap;background:#ffffff;border:1px solid #ddddd8;padding:12px;color:#111110;font-size:14px;line-height:1.6;">' . $missatge . '</div></div>';
    }
    $h .= '<hr style="border:none;border-top:1px solid #ddddd8;margin:24px 0 12px;">';
    $h .= $legal;
    $h .= '</div></body></html>';
    return $h;
}

function send_mail($to, $subject, $replyName, $replyEmail, $html, $text) {
    $b = '=_lbcn_' . bin2hex(random_bytes(8));
    $h  = "From: Web LinuxBCN <no-reply@linuxbcn.com>\r\n";
    if ($replyEmail !== '') $h .= "Reply-To: {$replyName} <{$replyEmail}>\r\n";
    $h .= "MIME-Version: 1.0\r\n";
    $h .= "Content-Type: multipart/alternative; boundary=\"{$b}\"\r\n";
    // quoted-printable: evita que el transport trenqui les linies llargues dins de l'HTML
    $t = quoted_printable_encode($text);
    $p = quoted_printable_encode($html);
    $body  = "--{$b}\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: quoted-printable\r\n\r\n" . $t . "\r\n";
    $body .= "--{$b}\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: quoted-printable\r\n\r\n" . $p . "\r\n";
    $body .= "--{$b}--\r\n";
    return mail($to, $subject, $body, $h);
}

if ((isset($_SERVER['REQUEST_METHOD']) ? $_SERVER['REQUEST_METHOD'] : '') !== 'POST') {
    out(405, array('error' => 'Metode no permes'));
}

$ref = parse_url(isset($_SERVER['HTTP_REFERER']) ? $_SERVER['HTTP_REFERER'] : '', PHP_URL_HOST);
if ($ref && $ref !== 'linuxbcn.com' && $ref !== 'www.linuxbcn.com') {
    out(403, array('error' => 'Origen no permes'));
}

// Camps trampa (honeypot): cap formulari legitim els ha d'omplir.
foreach (array('botcheck', 'lbcn_extra', 'empresa', 'website') as $trampa) {
    if (trim((string)(isset($_POST[$trampa]) ? $_POST[$trampa] : '')) !== '') {
        out(200, array('ok' => true));
    }
}

// Limit d'us: 5 enviaments per hora i 20s entre enviaments per IP
if (rate_limited()) {
    out(429, array('error' => 'Massa enviaments seguits. Torna-ho a provar mes tard.'));
}

$nom      = trim((string)(isset($_POST['nom']) ? $_POST['nom'] : ''));
$email    = trim((string)(isset($_POST['email']) ? $_POST['email'] : ''));
$tipus    = trim((string)(isset($_POST['tipus']) ? $_POST['tipus'] : ''));
$missatge = trim((string)(isset($_POST['missatge']) ? $_POST['missatge'] : ''));
$rgpd     = !empty($_POST['rgpd']);
$interes  = isset($_POST['interes']) ? $_POST['interes'] : array();
$lang     = (isset($_POST['lang']) && $_POST['lang'] === 'en') ? 'en' : 'ca';
if (!is_array($interes)) $interes = array();

$email = str_replace(array("\r", "\n"), '', $email);
$nom   = str_replace(array("\r", "\n"), ' ', $nom);

// El tipus ha de ser un dels valors del formulari
$tipus_valids = array('presencia', 'web', 'programari', 'wordpress', 'nose', 'artista-music', 'entitat-collectiu', 'negoci', 'altres', 'auditoria');
if (!in_array($tipus, $tipus_valids, true)) $tipus = '';

// Comanda d'Envelat: els mateixos filtres que el contacte, amb els camps de la factura.
// El preu el decideix el servidor; del navegador només arriba quin pla s'ha triat.
$comanda = array();
if ((isset($_POST['comanda']) ? $_POST['comanda'] : '') === 'envelat') {
    $camp = function($k) { return trim(str_replace(array("\r", "\n", "\t"), ' ', (string)(isset($_POST[$k]) && is_string($_POST[$k]) ? $_POST[$k] : ''))); };
    $plans = array('petita' => array('Entitat petita sense ànim de lucre', 90), 'general' => array('Resta d\'entitats', 180));
    $pla = $camp('pla');
    $domini = strtolower(preg_replace('#^https?://|^www\.|/.*$#i', '', $camp('domini')));
    $dev = strtolower(preg_replace('#^https?://|^www\.|/.*$#i', '', $camp('domini_dev')));
    $esDomini = '/\A([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}\z/';
    if (!isset($plans[$pla]) || $camp('entitat') === '' || $camp('nif') === '' || $camp('adreca') === ''
        || !preg_match($esDomini, $domini) || ($dev !== '' && !preg_match($esDomini, $dev))
        || strlen($camp('entitat') . $camp('nif') . $camp('adreca')) > 600) {
        out(422, array('error' => 'Falten dades o no son valides'));
    }
    $posada = !empty($_POST['posada']);
    $comanda = array(
        'Entitat' => $camp('entitat'),
        'NIF' => $camp('nif'),
        'Adreça' => $camp('adreca'),
        'Llicència' => $plans[$pla][0] . ': ' . $plans[$pla][1] . ' € + IVA l\'any',
        'Posada en marxa' => $posada ? '250 € + IVA' : 'No',
        'Total del primer any' => ($plans[$pla][1] + ($posada ? 250 : 0)) . ' € + IVA',
        'Domini' => $domini,
        'Domini de proves' => $dev !== '' ? $dev : '-',
        // Queda als dos correus quina versió s'ha acceptat.
        'Condicions acceptades' => 'versió 29/12/2026, https://linuxbcn.com/' . ($lang === 'en' ? 'en' : 'ca') . '/condicions-envelat/',
    );
    $tipus = '';
    $interes = array();
    if ($missatge === '') $missatge = '-';
}

if ($nom === '' || $missatge === '' || !$rgpd || !filter_var($email, FILTER_VALIDATE_EMAIL)
    // Només caràcters corrents a l'adreça.
    || !preg_match('/\A[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\z/', $email)) {
    out(422, array('error' => 'Falten dades o no son valides'));
}
if (strlen($nom) > 200 || strlen($email) > 200 || strlen($missatge) > 5000) {
    out(413, array('error' => 'El contingut es massa llarg'));
}

// Testimoni signat que hi posa contacte.js en carregar la pagina. Un POST
// directe (sense navegador) no el porta i es descarta en silenci.
$form_ts  = isset($_POST['form_ts']) ? $_POST['form_ts'] : 0;
$form_sig = isset($_POST['form_sig']) ? (string)$_POST['form_sig'] : '';
if (!valid_form_token($form_ts, $form_sig)) {
    out(200, array('ok' => true));
}

// Filtre de contingut: els enllacos son el senyal mes fort d'spam en un
// formulari d'introduccio. Llindar 5 (vegeu spam_score a _comu.php).
if (spam_score($missatge) >= 5) {
    out(200, array('ok' => true));
}

$interes_net = array();
foreach ($interes as $i) {
    $i = trim((string)$i);
    if ($i !== '' && strlen($i) <= 200) $interes_net[] = $i;
}

// Adreça del web que es vol auditar (formulari d'auditoria)
$web_auditar = trim(str_replace(array("\r", "\n", "\t"), ' ', (string)(isset($_POST['web_auditar']) && is_string($_POST['web_auditar']) ? $_POST['web_auditar'] : '')));
if (strlen($web_auditar) > 200) $web_auditar = '';

$esc = function($v) { return htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8'); };

$fila = function($label, $valor) use ($esc) {
    return '<tr>'
        . '<td style="padding:9px 12px 9px 0;border-bottom:1px solid #ddddd8;color:#6f6f6a;font-size:13px;white-space:nowrap;vertical-align:top;">' . $esc($label) . '</td>'
        . '<td style="padding:9px 0;border-bottom:1px solid #ddddd8;color:#111110;font-size:14px;">' . $esc($valor) . '</td>'
        . '</tr>';
};

$rows  = $fila($lang === 'en' ? 'Name' : 'Nom', $nom);
$rows .= $fila($lang === 'en' ? 'Email' : 'Correu', $email);
if ($tipus !== '') $rows .= $fila($lang === 'en' ? 'Type' : 'Tipus', $tipus);
if ($web_auditar !== '') $rows .= $fila($lang === 'en' ? 'Website' : 'Web', $web_auditar);
// Camps opcionals del formulari guiat
$extra = array();
foreach (array('ara' => ($lang === 'en' ? 'Uses now' : 'Fa servir ara'), 'termini' => ($lang === 'en' ? 'Deadline' : 'Termini')) as $k => $etiqueta) {
    $v = trim(str_replace(array("\r", "\n", "\t"), ' ', (string)(isset($_POST[$k]) && is_string($_POST[$k]) ? $_POST[$k] : '')));
    if ($v !== '' && strlen($v) <= 400) { $extra[$etiqueta] = $v; $rows .= $fila($etiqueta, $v); }
}
if ($interes_net) $rows .= $fila($lang === 'en' ? 'Interests' : 'Interessos', implode(', ', $interes_net));

foreach ($comanda as $k => $v) $rows .= $fila($k, $v);
$comandaText = '';
foreach ($comanda as $k => $v) $comandaText .= "$k: $v\n";

$priv = $lang === 'en' ? 'https://linuxbcn.com/en/privacitat/' : 'https://linuxbcn.com/ca/privacitat/';
$legalText = $lang === 'en'
    ? 'LinuxBCN · hola@linuxbcn.com · Barcelona<br>This email confirms your enquiry through linuxbcn.com. We use your data only to reply to you. See the <a href="' . $priv . '" style="color:#ad5209;">privacy policy</a>.'
    : 'LinuxBCN · hola@linuxbcn.com · Barcelona<br>Aquest correu &eacute;s la confirmaci&oacute; de la vostra consulta a linuxbcn.com. Fem servir les vostres dades nom&eacute;s per respondre-us. Consulteu la <a href="' . $priv . '" style="color:#ad5209;">pol&iacute;tica de privacitat</a>.';
$legal = '<p style="color:#6f6f6a;font-size:11px;line-height:1.6;margin:0;">' . $legalText . '</p>';

$msgEsc = $esc($missatge);

// Notificacio interna
$titleUs = $comanda ? 'Comanda d\'Envelat Memòries' : ($lang === 'en' ? 'New enquiry from the website' : 'Nova consulta des del web');
$htmlUs = email_frame($lang, $titleUs, '', $rows, $msgEsc, $legal);
$textUs = $titleUs . "\n\n" . $comandaText
    . "Nom: $nom\nCorreu: $email\n"
    . ($tipus !== '' ? "Tipus: $tipus\n" : '')
    . ($web_auditar !== '' ? "Web: $web_auditar\n" : '')
    . implode('', array_map(function ($k, $v) { return "$k: $v\n"; }, array_keys($extra), $extra))
    . ($interes_net ? "Interessos: " . implode(', ', $interes_net) . "\n" : '')
    . "\nMissatge:\n$missatge\n";
send_mail('hola@linuxbcn.com', $titleUs . ' - LinuxBCN', $nom, $email, $htmlUs, $textUs);

// Confirmacio al visitant (nomes si el POST ve del nostre web)
if ($ref === 'linuxbcn.com' || $ref === 'www.linuxbcn.com') {
    $titleYou = $lang === 'en' ? 'We have received your enquiry' : 'Hem rebut la vostra consulta';
    $introYou = $lang === 'en'
        ? 'Thank you for writing to us. We have received your enquiry and will reply by email, usually within 48 hours. Here is a copy of what you sent us:'
        : 'Gràcies per escriure\'ns. Hem rebut la vostra consulta i us respondrem per correu, normalment en menys de 48 hores. Aquí teniu una còpia del que ens heu enviat:';
    if ($comanda) {
        $titleYou = $lang === 'en' ? 'We have received your order' : 'Hem rebut la vostra comanda';
        $introYou = $lang === 'en'
            ? 'Thank you. We will email you the invoice; once the bank transfer arrives we will send the licence key and the plugin. Here is a copy of your order:'
            : 'Gràcies. Us enviarem la factura per correu i, quan hàgim rebut la transferència, la clau de llicència i l\'extensió. Aquesta és la còpia de la comanda:';
    }
    $htmlYou = email_frame($lang, $titleYou, $introYou, $rows, $msgEsc, $legal);
    $textYou = $comanda ? $introYou . "\n\n" . $comandaText . "\nLinuxBCN - hola@linuxbcn.com" : ($lang === 'en' ? "Thank you for writing to us. We have received your enquiry and will reply by email, usually within 48 hours." : "Gracies per escriure'ns. Hem rebut la vostra consulta i us respondrem per correu, normalment en menys de 48 hores.") . "\n\nMissatge:\n$missatge\n\nLinuxBCN - hola@linuxbcn.com";
    send_mail($email, $titleYou . ' - LinuxBCN', 'LinuxBCN', 'hola@linuxbcn.com', $htmlYou, $textYou);
}

out(200, array('ok' => true));
