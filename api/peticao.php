<?php
require_once __DIR__ . '/../includes/config.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? 'assinar';

try {
    $db = getDB();

    if ($method === 'GET' && $action === 'total') {
        $stmt = $db->query("SELECT COUNT(*) as total FROM peticoes");
        jsonResponse(['success' => true, 'total' => (int)$stmt->fetch()['total']]);
    }

    if ($method === 'POST' && $action === 'assinar') {
        $input = json_decode(file_get_contents('php://input'), true) ?? [];

        $errors = validateInput([
            'nome'  => ['required', 'max' => 150],
            'email' => ['required', 'email'],
        ], $input);

        if ($errors) jsonResponse(['success' => false, 'errors' => $errors], 422);

        // evitar duplicata de email
        $chk = $db->prepare("SELECT id FROM peticoes WHERE email = :email");
        $chk->execute([':email' => sanitize($input['email'])]);
        if ($chk->fetch()) {
            jsonResponse(['success' => false, 'message' => 'Este e-mail já assinou a petição'], 409);
        }

        $stmt = $db->prepare(
            "INSERT INTO peticoes (nome, email, pais, mensagem) VALUES (:nome, :email, :pais, :msg)"
        );
        $stmt->execute([
            ':nome'  => sanitize($input['nome']),
            ':email' => sanitize($input['email']),
            ':pais'  => sanitize($input['pais'] ?? ''),
            ':msg'   => sanitize($input['mensagem'] ?? ''),
        ]);

        $total = (int)$db->query("SELECT COUNT(*) FROM peticoes")->fetchColumn();
        jsonResponse(['success' => true, 'message' => 'Assinatura registrada! Obrigado.', 'total' => $total], 201);
    }

    jsonResponse(['success' => false, 'message' => 'Ação desconhecida'], 400);

} catch (Throwable $e) {
    $msg = APP_ENV === 'development' ? $e->getMessage() : 'Erro interno';
    jsonResponse(['success' => false, 'message' => $msg], 500);
}
