<?php
/**
 * Genera analytics-cache.json a partir de la API de GoatCounter.
 * Lògica portada de fetch_goatcounter_analytics.py (goatcounter-dashboard).
 *
 * Ús: GET /admin/fetch-analytics.php
 *     L'accés està protegit per HTTP Basic Auth (static/admin/.htaccess).
 *     → escriu analytics-cache.json al mateix directori
 *     → retorna JSON {status, total, generated} o {error}
 */
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
set_time_limit(90);

// Defensa en profunditat: només si el servidor ha autenticat la petició (Basic Auth)
$user = $_SERVER['PHP_AUTH_USER'] ?? $_SERVER['REMOTE_USER'] ?? '';
if ($user === '') {
    http_response_code(403);
    echo json_encode(['error' => 'Accés denegat']);
    exit;
}

if (!function_exists('curl_init')) {
    http_response_code(500);
    echo json_encode(['error' => 'cURL no disponible al servidor']);
    exit;
}

require dirname(__DIR__, 2) . '/.linuxbcn-secrets.php';
define('GC_BASE',   'https://linuxbcn.goatcounter.com/api/v0');
define('CACHE_FILE', __DIR__ . '/analytics-cache.json');

// ── gc_fetch: retorna array de dades o ['__error' => $codi] ──────────────────

function gc_fetch(string $path, array $params = []): array {
    $url = GC_BASE . $path;
    if ($params) $url .= '?' . http_build_query($params);
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 25,
        CURLOPT_HTTPHEADER     => [
            'Authorization: Bearer ' . GC_TOKEN,
            'Accept: application/json',
        ],
    ]);
    $body   = curl_exec($ch);
    $status = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $err    = curl_error($ch);
    if ($body === false || $err) return ['__error' => 0, '__msg' => 'Error de xarxa: ' . $err];
    if ($status >= 400)         return ['__error' => $status];
    $decoded = json_decode($body, true);
    return is_array($decoded) ? $decoded : ['__error' => $status, '__msg' => 'Resposta invàlida'];
}

// ── _norm_stats: equivalent de Python _norm_stats ────────────────────────────
// Llegeix directament {name, id, count} de cada element — sense fallbacks

function norm_stats(array $items): array {
    $out = [];
    foreach ($items as $item) {
        $name  = $item['name'] ?? $item['id'] ?? 'Desconegut';
        $count = (int)($item['count'] ?? 0);
        if ($count > 0) {
            $out[] = ['name' => $name, 'id' => $item['id'] ?? $name, 'count' => $count];
        }
    }
    usort($out, fn($a, $b) => $b['count'] - $a['count']);
    return $out;
}

// ── extract_lang i extract_section ───────────────────────────────────────────

function extract_lang(string $path): string {
    $langs = ['ca', 'en', 'es'];
    $parts = array_values(array_filter(explode('/', $path)));
    foreach ($parts as $p) {
        if (in_array($p, $langs, true)) return $p;
    }
    return 'ca';
}

function extract_section(string $path): string {
    $langs = ['ca', 'en', 'es', 'fr', 'de', 'it', 'pt'];
    $parts = array_values(array_filter(explode('/', $path)));
    if (!$parts) return 'inici';
    $idx = in_array($parts[0], $langs, true) ? 1 : 0;
    return $parts[$idx] ?? 'inici';
}

// ── Paràmetres de cerca ───────────────────────────────────────────────────────

$end   = date('Y-m-d', strtotime('+1 day'));  // GoatCounter: end = 00:00 d'aquell dia → +1 per incloure avui
$start = date('Y-m-d', strtotime('-365 days'));
// /stats/total NO accepta 'limit': amb limit retorna 400 i es perd el total
// real. /stats/hits, en canvi, mai no retorna més de 100 pàgines (el 'limit'
// no el pot superar), així que la seva suma no coincideix amb el total del lloc.
$range  = ['start' => $start, 'end' => $end];
$params = $range + ['limit' => 100];

// ── Total real + sèrie diària completa (/stats/total) ────────────────────────
// Aquesta és l'única font del total: inclou les pàgines de cua que /stats/hits
// no retorna, i els esdeveniments (total_events) van per separat.

$total_raw   = gc_fetch('/stats/total', $range);
usleep(400000);
$total_real  = isset($total_raw['total']) ? (int)$total_raw['total'] : null;
$events_real = isset($total_raw['total_events']) ? (int)$total_raw['total_events'] : 0;
$days_total  = [];
foreach (($total_raw['stats'] ?? []) as $st) {
    $date = substr((string)($st['day'] ?? ''), 0, 10);
    if (strlen($date) === 10) $days_total[$date] = (int)($st['daily'] ?? 0);
}

// ── Crida principal: hits per pàgina ─────────────────────────────────────────

$hits_raw = gc_fetch('/stats/hits', $params);
usleep(400000);

if (isset($hits_raw['__error'])) {
    $code = (int)$hits_raw['__error'];
    if ($code === 429) {
        $msg = 'GoatCounter ha limitat les crides (429). Espera 1-2 minuts i torna a prémer Actualitzar.';
    } elseif ($code === 401 || $code === 403) {
        $msg = 'Token de GoatCounter invàlid o caducat (' . $code . '). Regenera\'l a goatcounter.com/settings/api i actualitza\'l a fetch-analytics.php línia 14.';
    } elseif ($code >= 500) {
        $msg = 'GoatCounter té una incidència als seus servidors (' . $code . '). No és un problema del teu token. Torna-ho a provar en uns minuts.';
    } else {
        $msg = $hits_raw['__msg'] ?? 'Error de connexió (HTTP ' . $code . '). Torna-ho a provar.';
    }
    http_response_code(502);
    echo json_encode(['error' => $msg, 'http_status' => $code]);
    exit;
}

// ── Processa hits (lògica equivalent al Python) ───────────────────────────────

$hits_by_day = [];
$consultes   = 0;
$by_section  = [];
$by_lang     = [];
$hits_pages  = [];
$pages_daily = [];
$sections_daily = [];
$total       = 0;

foreach (($hits_raw['hits'] ?? []) as $path_item) {
    $path = (string)($path_item['path'] ?? '');
    if (str_starts_with($path, '/admin') || str_ends_with($path, '.php')) continue;

    $section    = extract_section($path);
    $lang       = extract_lang($path);
    $path_total = 0;

    foreach (($path_item['stats'] ?? []) as $stat) {
        $date  = substr((string)($stat['day'] ?? ''), 0, 10);
        $d = $stat['daily'] ?? 0;
        $count = is_array($d) ? array_sum($d) : (int)$d;
        if (!$count) continue;
        $total                += $count;
        $path_total           += $count;
        $by_section[$section]  = ($by_section[$section] ?? 0) + $count;
        $by_lang[$lang]        = ($by_lang[$lang] ?? 0) + $count;
        if (strlen($date) === 10) {
            $hits_by_day[$date] = ($hits_by_day[$date] ?? 0) + $count;
            $pages_daily[$path][$date]       = ($pages_daily[$path][$date] ?? 0) + $count;
            $sections_daily[$section][$date] = ($sections_daily[$section][$date] ?? 0) + $count;
        }
    }

    if ($path_total > 0) {
        if (strpos($path, 'formulari-enviat') !== false) {
            $consultes += $path_total;
        } else {
            $hits_pages[$path] = ($hits_pages[$path] ?? 0) + $path_total;
        }
    }
}

ksort($hits_by_day);
arsort($by_section);
arsort($hits_pages);

// Sèrie diària: la de /stats/total (completa, amb els dies a zero), no la
// suma per pàgina, que només cobreix les 100 pàgines que retorna /stats/hits.
if ($days_total) {
    ksort($days_total);
    $today_str = date('Y-m-d');
    // Retalla els dies previs a la primera visita (GoatCounter encara no
    // comptava): el gràfic i els «dies sense visites» comencen allà.
    $first = null;
    foreach ($days_total as $date => $count) { if ($count > 0) { $first = $date; break; } }
    $hbd_arr = [];
    foreach ($days_total as $date => $count) {
        if ($date > $today_str) continue;                           // end és demà (exclusiu)
        if ($first === null || $date < $first) continue;
        $hbd_arr[] = ['date' => $date, 'count' => $count];
    }
} else {
    $hbd_arr = array_map(fn($d, $c) => ['date' => $d, 'count' => $c], array_keys($hits_by_day), array_values($hits_by_day));
}
$hits_list = [];
foreach (array_slice($hits_pages, 0, 30, true) as $path => $count) {
    $hits_list[] = ['path' => $path, 'count' => $count];
}

// ── Estadístiques per projecte ───────────────────────────────────────────────
// /stats/hits només retorna 100 pàgines: els projectes nous (amb poques o cap
// visita) no hi surten mai i no se'n podia veure l'impacte. Amb include_paths +
// path_by_name es demana de cop el recompte de TOTES les fitxes de projecte del
// web (les que hi ha al sitemap), tinguin les visites que tinguin.
// GoatCounter desa els camins sense barra final («/ca/projectes/slug»).

function sitemap_projectes(string $site_dir): array {
    $out = [];
    foreach (['ca', 'en'] as $lang) {
        $file = $site_dir . '/' . $lang . '/sitemap.xml';
        if (!is_file($file)) continue;
        $xml = (string)@file_get_contents($file);
        if ($xml === '') continue;
        if (!preg_match_all('#<url>(.*?)</url>#s', $xml, $urls)) continue;
        foreach ($urls[1] as $bloc) {
            if (!preg_match('#<loc>\s*([^<\s]+)\s*</loc>#', $bloc, $lm)) continue;
            $path = (string)(parse_url($lm[1], PHP_URL_PATH) ?: '');
            if (!preg_match('#^/(?:ca|en)/projectes/([a-z0-9-]+)/?$#', $path, $pm)) continue;
            $slug = $pm[1];
            $out[$slug]['paths'][rtrim($path, '/')] = $lang;
            if (preg_match('#<lastmod>\s*([0-9]{4}-[0-9]{2}-[0-9]{2})#', $bloc, $dm)) {
                if (!isset($out[$slug]['lastmod']) || $dm[1] > $out[$slug]['lastmod']) {
                    $out[$slug]['lastmod'] = $dm[1];
                }
            }
        }
    }
    return $out;
}

$proj_pages = sitemap_projectes(dirname(__DIR__));   // www/ (el sitemap publicat)
if (!$proj_pages) {
    // Sense sitemap (proves en local): surt de les pàgines que ja tenim
    foreach (array_keys($hits_pages) as $p) {
        if (preg_match('#^/(?:ca|en)/projectes/([a-z0-9-]+)/?$#', $p, $pm)) {
            $proj_pages[$pm[1]]['paths'][rtrim($p, '/')] = extract_lang($p);
        }
    }
}

$proj_hits = [];       // path => ['total' => n, 'daily' => [data => n]]
$proj_paths = [];
foreach ($proj_pages as $info) {
    foreach (array_keys($info['paths'] ?? []) as $p) $proj_paths[] = $p;
}
$proj_paths = array_values(array_unique($proj_paths));

foreach (array_chunk($proj_paths, 100) as $tros) {
    usleep(400000);
    // include_paths és UN sol valor separat per comes: si es repeteix el paràmetre,
    // GoatCounter només es queda amb el primer camí. (Comprovat: repetit → 1 camí;
    // separat per comes → tots.)
    $res = gc_fetch('/stats/hits', $range + [
        'limit'         => 100,
        'path_by_name'  => 'true',
        'include_paths' => implode(',', $tros),
    ]);
    if (isset($res['__error'])) continue;   // silenciós: la resta del dashboard funciona igual
    foreach (($res['hits'] ?? []) as $item) {
        $path = rtrim((string)($item['path'] ?? ''), '/');
        if (!in_array($path, $tros, true)) continue;
        $tot = 0; $daily = [];
        foreach (($item['stats'] ?? []) as $stat) {
            $date = substr((string)($stat['day'] ?? ''), 0, 10);
            $d    = $stat['daily'] ?? 0;
            $n    = is_array($d) ? array_sum($d) : (int)$d;
            if (!$n) continue;
            $tot += $n;
            if (strlen($date) === 10) $daily[$date] = ($daily[$date] ?? 0) + $n;
        }
        if ($tot > 0) $proj_hits[$path] = ['total' => $tot, 'daily' => $daily];
    }
}

$projects = [];
foreach ($proj_pages as $slug => $info) {
    $total = 0; $daily = []; $last = '';
    foreach (array_keys($info['paths'] ?? []) as $p) {
        $h = $proj_hits[$p] ?? null;
        if (!$h) continue;
        $total += $h['total'];
        foreach ($h['daily'] as $date => $n) {
            $daily[$date] = ($daily[$date] ?? 0) + $n;
            if ($date > $last) $last = $date;
        }
    }
    ksort($daily);
    $projects[] = [
        'slug'    => $slug,
        'count'   => $total,          // visites del període de la cache
        'daily'   => $daily,          // per dia (per al filtre de període del dashboard)
        'last'    => $last,           // últim dia amb visites
        'lastmod' => $info['lastmod'] ?? '',
    ];
}
usort($projects, fn($a, $b) => ($b['count'] <=> $a['count']) ?: strcmp((string)$b['lastmod'], (string)$a['lastmod']));

// Guard: si no hi ha pàgines, conserva la cache anterior (evita buidar-la).
$prev_has_hits = false;
if (is_file(CACHE_FILE)) {
    $prev_cache = json_decode((string)@file_get_contents(CACHE_FILE), true);
    if (is_array($prev_cache)) $prev_has_hits = !empty($prev_cache['hits']);
}
if (empty($hits_pages) && $prev_has_hits) {
    http_response_code(502);
    echo json_encode(['error' => 'GoatCounter no ha retornat pàgines; es conserva la cache anterior.']);
    exit;
}

// ── Crides secundàries (fallen en silenci, com al Python safe_fetch_stats) ───

function safe_stats(string $endpoint, array $params): array {
    usleep(400000);
    $raw = gc_fetch($endpoint, $params);
    if (isset($raw['__error'])) return [];
    return norm_stats($raw['stats'] ?? []);
}

$refs_list = [];
usleep(400000);
$refs_raw = gc_fetch('/stats/toprefs', array_merge($params, ['limit' => 20]));
if (!isset($refs_raw['__error'])) {
    foreach (($refs_raw['stats'] ?? []) as $ref) {
        $count = (int)($ref['count'] ?? 0);
        if ($count > 0) $refs_list[] = ['name' => $ref['name'] ?? $ref['id'] ?? '(directe)', 'count' => $count, 'id' => $ref['id'] ?? ''];
    }
}

$browsers  = safe_stats('/stats/browsers',  array_merge($params, ['limit' => 10]));
$systems   = safe_stats('/stats/systems',   array_merge($params, ['limit' => 10]));
$sizes     = safe_stats('/stats/sizes',     array_merge($params, ['limit' => 10]));
$locations = safe_stats('/stats/locations', array_merge($params, ['limit' => 20]));

// ── Escriu cache ──────────────────────────────────────────────────────────────

$output = [
    'generated'   => gmdate('Y-m-d\TH:i:s\Z'),
    'period'      => ['start' => $start, 'end' => $end],
    'total'       => $total_real ?? $total,
    'total_unique'=> 0,
    // El formulari de contacte envia l'esdeveniment /formulari-enviat (event:true).
    // Els esdeveniments no surten a /stats/hits: es compten amb total_events.
    'consultes'   => $consultes ?: $events_real,
    // /stats/hits retorna com a màxim 100 pàgines: si n'arriben 100, la cua de
    // pàgines no hi és i els agregats per pàgina/secció/idioma queden curts.
    'paths_capped'=> count($hits_pages) >= 100,
    'hits_by_day' => $hbd_arr,
    'hits'        => $hits_list,
    'by_lang'     => $by_lang,
    'by_section'  => $by_section,
    'pages_daily'    => $pages_daily,
    'sections_daily' => $sections_daily,
    // Totes les fitxes de projecte del web, amb visites o sense: els projectes
    // nous no arriben al top 100 de /stats/hits i quedaven fora del dashboard.
    'projects'    => $projects,
    'refs'        => $refs_list,
    'browsers'    => $browsers,
    'systems'     => $systems,
    'sizes'       => $sizes,
    'locations'   => $locations,
];

$json = json_encode($output, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

if (file_put_contents(CACHE_FILE, $json) === false) {
    http_response_code(500);
    echo json_encode(['error' => 'No s\'ha pogut escriure analytics-cache.json. Comprova els permisos del directori /admin/.']);
    exit;
}

echo json_encode([
    'status'    => 'ok',
    'total'     => $output['total'],
    'generated' => $output['generated'],
    'period'    => $output['period'],
]);
