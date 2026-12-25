<?php
// Contact form endpoint for visionaryaitechnologies.com.
// Accepts a JSON POST from the website and delivers it to the support
// mailbox through the local mail server. It sends nowhere else.

declare(strict_types=1);

const RECIPIENT = 'support@visionaryaitechnologies.com';
const SENDER = 'support@visionaryaitechnologies.com';
const ALLOWED_ORIGINS = [
    'https://www.visionaryaitechnologies.com',
    'https://visionaryaitechnologies.com',
];

function respond(int $status, array $body): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($body);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'method']);
}

// Browsers send Origin on cross-site posts; refuse any other site's.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !in_array($origin, ALLOWED_ORIGINS, true)) {
    respond(403, ['ok' => false, 'error' => 'origin']);
}

$data = json_decode((string) file_get_contents('php://input', false, null, 0, 20000), true);
if (!is_array($data)) {
    respond(400, ['ok' => false, 'error' => 'json']);
}

$field = static function (string $key, int $max) use ($data): string {
    $value = $data[$key] ?? '';
    return is_string($value) ? trim(mb_substr($value, 0, $max)) : '';
};
// Header-bound values must stay on one line.
$oneLine = static fn (string $v): string => trim((string) preg_replace('/[\x00-\x1F\x7F]+/', ' ', $v));

$name = $oneLine($field('name', 120));
$email = $oneLine($field('email', 200));
$phone = $oneLine($field('phone', 40));
$subject = $oneLine($field('subject', 160));
$message = $field('message', 5000);

// Honeypot: the "website" field is hidden from people, so only bots fill it.
// Answer as if it worked and send nothing.
if ($field('website', 200) !== '') {
    respond(200, ['ok' => true]);
}

if ($name === '' || $message === '' || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    respond(422, ['ok' => false, 'error' => 'invalid']);
}

$body = implode("\n", [
    "Name: $name",
    "Email: $email",
    'Phone: ' . ($phone !== '' ? $phone : 'not given'),
    'Subject: ' . ($subject !== '' ? $subject : 'Project inquiry'),
    '',
    'Message:',
    $message,
    '',
    '-- ',
    'Sent from the contact form at visionaryaitechnologies.com',
    'Sender IP: ' . ($_SERVER['REMOTE_ADDR'] ?? 'unknown'),
    '',
]);

$headers = [
    'From' => 'Visionary AI website <' . SENDER . '>',
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => '8bit',
];
$mailSubject = mb_encode_mimeheader('Website enquiry: ' . ($subject !== '' ? $subject : $name), 'UTF-8', 'B');

if (!mail(RECIPIENT, $mailSubject, $body, $headers, '-f ' . SENDER)) {
    respond(500, ['ok' => false, 'error' => 'send']);
}

respond(200, ['ok' => true]);
