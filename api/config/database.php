<?php
/**
 * KRM FixDesk - MySQLi Database Connection
 * Single connection per request, tenant_id applied in queries.
 */

define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'krm_fixdesk');

$GLOBALS['mysqli_conn'] = null;

function get_db_connection() {
    if ($GLOBALS['mysqli_conn'] !== null) {
        return $GLOBALS['mysqli_conn'];
    }
    $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    if ($conn->connect_error) {
        return null;
    }
    $conn->set_charset('utf8mb4');
    $GLOBALS['mysqli_conn'] = $conn;
    return $conn;
}
