<?php
// MediCare Healthcare SaaS - Dynamic Production Entry Point
header("Cache-Control: no-cache, no-store, must-revalidate, max-age=0");
header("Pragma: no-cache");
header("Expires: 0");
header('Clear-Site-Data: "cache"');
header("X-Content-Type-Options: nosniff");

// Serve index.html with timestamped cache busting to guarantee zero stale cache
$html = file_get_contents(__DIR__ . '/index.html');
$timestamp = time();
$html = preg_replace('/\?v=[0-9\.]+/', '?t=' . $timestamp, $html);
echo $html;
exit;
