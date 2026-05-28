<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/jwt.php';
require_once __DIR__ . '/../config/auth_middleware.php';

$conn = get_db_connection();
if (!$conn) {
    http_response_code(500);
    echo json_encode(['status' => false, 'message' => 'Database error']);
    exit;
}

$tenant_id = (int) $tenant_id;

// Today's services
$r = $conn->query("SELECT COUNT(*) as c FROM services WHERE tenant_id = $tenant_id AND service_date = CURDATE() AND status != 'cancelled'");
$today_services = (int) $r->fetch_assoc()['c'];

// Pending
$r = $conn->query("SELECT COUNT(*) as c FROM services WHERE tenant_id = $tenant_id AND status IN ('pending', 'assigned', 'in_progress')");
$pending_services = (int) $r->fetch_assoc()['c'];

// Completed
$r = $conn->query("SELECT COUNT(*) as c FROM services WHERE tenant_id = $tenant_id AND status = 'completed'");
$completed_services = (int) $r->fetch_assoc()['c'];

// Total customers
$r = $conn->query("SELECT COUNT(*) as c FROM customers WHERE tenant_id = $tenant_id");
$total_customers = (int) $r->fetch_assoc()['c'];

// Monthly revenue (current month from paid bills)
$r = $conn->query("SELECT COALESCE(SUM(paid_amount), 0) as rev FROM service_bills WHERE tenant_id = $tenant_id AND status IN ('paid', 'partial') AND MONTH(created_at) = MONTH(CURDATE()) AND YEAR(created_at) = YEAR(CURDATE())");
$monthly_revenue = (float) $r->fetch_assoc()['rev'];

// Upcoming reminders (next 7 days)
$r = $conn->query("SELECT COUNT(*) as c FROM service_reminders WHERE tenant_id = $tenant_id AND reminder_date >= CURDATE() AND reminder_date <= DATE_ADD(CURDATE(), INTERVAL 7 DAY) AND is_completed = 0");
$upcoming_reminders = (int) $r->fetch_assoc()['c'];

// Monthly service count (last 6 months for chart)
$months = [];
for ($i = 5; $i >= 0; $i--) {
    $d = date('Y-m', strtotime("-$i months"));
    $r = $conn->query("SELECT COUNT(*) as c FROM services WHERE tenant_id = $tenant_id AND DATE_FORMAT(service_date, '%Y-%m') = '$d' AND status != 'cancelled'");
    $months[] = ['month' => $d, 'count' => (int) $r->fetch_assoc()['c']];
}

// Revenue by month (last 6 months)
$revenue_months = [];
for ($i = 5; $i >= 0; $i--) {
    $d = date('Y-m', strtotime("-$i months"));
    $r = $conn->query("SELECT COALESCE(SUM(paid_amount), 0) as rev FROM service_bills WHERE tenant_id = $tenant_id AND DATE_FORMAT(created_at, '%Y-%m') = '$d' AND status IN ('paid', 'partial')");
    $revenue_months[] = ['month' => $d, 'revenue' => (float) $r->fetch_assoc()['rev']];
}

echo json_encode([
    'status' => true,
    'message' => 'Data fetched',
    'data' => [
        'today_services' => $today_services,
        'pending_services' => $pending_services,
        'completed_services' => $completed_services,
        'total_customers' => $total_customers,
        'monthly_revenue' => $monthly_revenue,
        'upcoming_reminders' => $upcoming_reminders,
        'monthly_service_count' => $months,
        'monthly_revenue_chart' => $revenue_months
    ]
]);
