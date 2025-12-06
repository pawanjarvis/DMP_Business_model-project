<!DOCTYPE html>
<html lang="hi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard - DMP Business</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        body {
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
            color: #333;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
        }
        
        /* Navigation */
        .navbar {
            background: rgba(255, 255, 255, 0.95);
            box-shadow: 0 2px 20px rgba(0,0,0,0.1);
            padding: 1rem 2rem;
            backdrop-filter: blur(10px);
        }
        
        .nav-container {
            max-width: 1400px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .logo {
            font-size: 1.8rem;
            font-weight: bold;
            color: #007bff;
            text-decoration: none;
        }
        
        .admin-menu {
            display: flex;
            gap: 2rem;
            align-items: center;
        }
        
        .admin-menu a {
            color: #333;
            text-decoration: none;
            font-weight: 500;
            transition: color 0.3s ease;
        }
        
        .admin-menu a:hover {
            color: #007bff;
        }
        
        .logout-btn {
            background: #dc3545;
            color: white;
            padding: 0.6rem 1.2rem;
            border-radius: 20px;
            text-decoration: none;
            font-weight: 600;
            transition: all 0.3s ease;
        }
        
        .logout-btn:hover {
            background: #c82333;
            transform: translateY(-2px);
        }

        /* Main Content */
        .main-container {
            flex: 1;
            padding: 2rem;
            max-width: 1400px;
            margin: 0 auto;
            width: 100%;
        }

        /* Welcome Section */
        .welcome-section {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 3rem;
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.2);
            text-align: center;
            margin-bottom: 3rem;
        }
        
        .welcome-section h1 {
            font-size: 2.8rem;
            margin-bottom: 1rem;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }
        
        .welcome-section p {
            font-size: 1.2rem;
            opacity: 0.9;
            max-width: 600px;
            margin: 0 auto;
        }

        /* Stats Grid */
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 2rem;
            margin-bottom: 3rem;
        }
        
        .stat-card {
            background: white;
            padding: 2.5rem;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            text-align: center;
            transition: transform 0.3s ease;
            border-left: 4px solid;
        }
        
        .stat-card:hover {
            transform: translateY(-5px);
        }
        
        .stat-card.users {
            border-left-color: #007bff;
        }
        
        .stat-card.bills {
            border-left-color: #28a745;
        }
        
        .stat-card.revenue {
            border-left-color: #ff6b00;
        }
        
        .stat-card.average {
            border-left-color: #6f42c1;
        }
        
        .stat-icon {
            font-size: 3rem;
            margin-bottom: 1rem;
        }
        
        .stat-card.users .stat-icon { color: #007bff; }
        .stat-card.bills .stat-icon { color: #28a745; }
        .stat-card.revenue .stat-icon { color: #ff6b00; }
        .stat-card.average .stat-icon { color: #6f42c1; }
        
        .stat-number {
            font-size: 2.8rem;
            font-weight: bold;
            color: #333;
            margin-bottom: 0.5rem;
        }
        
        .stat-label {
            color: #666;
            font-size: 1.1rem;
            font-weight: 500;
        }

        /* Tabs Navigation */
        .tabs-container {
            background: white;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            margin-bottom: 3rem;
            overflow: hidden;
        }
        
        .tabs-header {
            display: flex;
            background: #f8f9fa;
            border-bottom: 2px solid #e9ecef;
        }
        
        .tab-btn {
            padding: 1.5rem 2rem;
            background: none;
            border: none;
            cursor: pointer;
            font-size: 1.1rem;
            font-weight: 600;
            color: #666;
            transition: all 0.3s ease;
            border-bottom: 3px solid transparent;
        }
        
        .tab-btn.active {
            color: #007bff;
            border-bottom-color: #007bff;
            background: white;
        }
        
        .tab-btn:hover {
            color: #007bff;
        }
        
        .tab-content {
            display: none;
            padding: 2rem;
        }
        
        .tab-content.active {
            display: block;
        }

        /* Tables */
        .data-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 1rem;
        }
        
        .data-table th,
        .data-table td {
            padding: 1.2rem;
            text-align: left;
            border-bottom: 1px solid #e9ecef;
        }
        
        .data-table th {
            background: #f8f9fa;
            font-weight: 600;
            color: #333;
            position: sticky;
            top: 0;
        }
        
        .data-table tr:hover {
            background: #f8f9fa;
        }
        
        .data-table .action-btn {
            padding: 0.5rem 1rem;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 0.9rem;
            margin-right: 0.5rem;
            transition: all 0.3s ease;
        }
        
        .data-table .view-btn {
            background: #007bff;
            color: white;
        }
        
        .data-table .edit-btn {
            background: #ffc107;
            color: #333;
        }
        
        .data-table .delete-btn {
            background: #dc3545;
            color: white;
        }
        
        .data-table .action-btn:hover {
            transform: translateY(-2px);
        }

        /* Charts Section */
        .charts-section {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
            gap: 2rem;
            margin-bottom: 3rem;
        }
        
        .chart-card {
            background: white;
            padding: 2rem;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        
        .chart-header {
            text-align: center;
            margin-bottom: 1.5rem;
        }
        
        .chart-header h3 {
            color: #333;
            margin-bottom: 0.5rem;
        }
        
        .chart-placeholder {
            background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
            border-radius: 10px;
            padding: 3rem;
            text-align: center;
            color: #666;
        }

        /* Quick Actions */
        .quick-actions {
            background: white;
            padding: 2rem;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            margin-bottom: 3rem;
        }
        
        .actions-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1.5rem;
        }
        
        .action-item {
            text-align: center;
            padding: 1.5rem;
            background: #f8f9fa;
            border-radius: 10px;
            transition: all 0.3s ease;
            cursor: pointer;
        }
        
        .action-item:hover {
            background: #007bff;
            color: white;
            transform: translateY(-3px);
        }
        
        .action-icon {
            font-size: 2rem;
            margin-bottom: 1rem;
        }

        /* Footer */
        footer {
            background: #333;
            color: white;
            text-align: center;
            padding: 2rem;
            margin-top: auto;
        }
        
        .footer-content {
            max-width: 1000px;
            margin: 0 auto;
        }
        
        .footer-links {
            display: flex;
            justify-content: center;
            gap: 1.5rem;
            margin: 1.5rem 0;
            flex-wrap: wrap;
        }
        
        .footer-links a {
            color: #fff;
            text-decoration: none;
            transition: color 0.3s ease;
        }
        
        .footer-links a:hover {
            color: #007bff;
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
            .charts-section {
                grid-template-columns: 1fr;
            }
        }
        
        @media (max-width: 768px) {
            .nav-container {
                flex-direction: column;
                gap: 1rem;
            }
            
            .admin-menu {
                flex-wrap: wrap;
                justify-content: center;
            }
            
            .main-container {
                padding: 1rem;
            }
            
            .welcome-section {
                padding: 2rem;
            }
            
            .welcome-section h1 {
                font-size: 2.2rem;
            }
            
            .stats-grid {
                grid-template-columns: 1fr;
            }
            
            .tabs-header {
                flex-direction: column;
            }
            
            .tab-btn {
                width: 100%;
                text-align: center;
            }
            
            .data-table {
                font-size: 0.9rem;
            }
            
            .data-table th,
            .data-table td {
                padding: 0.8rem;
            }
        }
        
        @media (max-width: 480px) {
            .welcome-section {
                padding: 1.5rem;
            }
            
            .stat-card,
            .chart-card,
            .quick-actions {
                padding: 1.5rem;
            }
            
            .stat-number {
                font-size: 2.2rem;
            }
        }

        /* Data Status Alert */
        .data-status {
            padding: 1rem;
            border-radius: 10px;
            margin-bottom: 1.5rem;
            display: flex;
            align-items: center;
            gap: 1rem;
        }
        
        .data-status.warning {
            background: #fff3cd;
            color: #856404;
            border: 1px solid #ffeaa7;
        }
        
        .data-status.info {
            background: #d1ecf1;
            color: #0c5460;
            border: 1px solid #bee5eb;
        }
        
        .data-status i {
            font-size: 1.5rem;
        }
    </style>
</head>
<body>
    <!-- Navigation -->
    <nav class="navbar">
        <div class="nav-container">
            <a href="index.html" class="logo">DMP Business Admin</a>
            <div class="admin-menu">
                <a href="index.html">🏠 Main Site</a>
                <a href="dashboard.html">📊 User Dashboard</a>
                <a href="settings.html">⚙️ Settings</a>
                <a href="#" onclick="confirmLogout()" class="logout-btn">🚪 Logout</a>
            </div>
        </div>
    </nav>

    <!-- Main Content -->
    <div class="main-container">
        <!-- Welcome Section -->
        <div class="welcome-section">
            <h1>Admin Dashboard 👨‍💼</h1>
            <p>Manage your business data and monitor system performance</p>
        </div>

        <!-- Data Status Alert -->
        <div class="data-status warning" id="dataStatus">
            <i class="fas fa-exclamation-triangle"></i>
            <div>
                <h3>Data Mismatch Detected</h3>
                <p>Your registration data and billing data are not synchronized. <a href="#" onclick="syncData()">Click here to fix</a></p>
            </div>
        </div>

        <!-- Statistics Grid -->
        <div class="stats-grid">
            <div class="stat-card users">
                <div class="stat-icon">👥</div>
                <div class="stat-number" id="totalUsers">0</div>
                <div class="stat-label">Total Users</div>
            </div>
            
            <div class="stat-card bills">
                <div class="stat-icon">🧾</div>
                <div class="stat-number" id="totalBills">0</div>
                <div class="stat-label">Total Bills</div>
            </div>
            
            <div class="stat-card revenue">
                <div class="stat-icon">💰</div>
                <div class="stat-number" id="totalRevenue">₹0.00</div>
                <div class="stat-label">Total Revenue</div>
            </div>
            
            <div class="stat-card average">
                <div class="stat-icon">📊</div>
                <div class="stat-number" id="averageBill">₹0.00</div>
                <div class="stat-label">Average Bill</div>
            </div>
        </div>

        <!-- Tabs Container -->
        <div class="tabs-container">
            <div class="tabs-header">
                <button class="tab-btn active" onclick="openTab('users-tab')">👥 Users</button>
                <button class="tab-btn" onclick="openTab('bills-tab')">🧾 Bills</button>
                <button class="tab-btn" onclick="openTab('reports-tab')">📊 Reports</button>
                <button class="tab-btn" onclick="openTab('system-tab')">⚙️ System</button>
            </div>

            <!-- Users Tab -->
            <div id="users-tab" class="tab-content active">
                <h3>Registered Users (<span id="users-count">0</span>)</h3>
                <div style="overflow-x: auto;">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Mobile</th>
                                <th>Email</th>
                                <th>Address</th>
                                <th>Registered</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="users-table-body">
                            <!-- Users data will be populated here -->
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Bills Tab -->
            <div id="bills-tab" class="tab-content">
                <h3>Generated Bills (<span id="bills-count">0</span>)</h3>
                <div style="overflow-x: auto;">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Bill ID</th>
                                <th>Customer</th>
                                <th>Product</th>
                                <th>Amount</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="bills-table-body">
                            <!-- Bills data will be populated here -->
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Reports Tab -->
            <div id="reports-tab" class="tab-content">
                <h3>Business Reports</h3>
                <div class="charts-section">
                    <div class="chart-card">
                        <div class="chart-header">
                            <h3>Revenue Chart</h3>
                            <p>Monthly revenue analysis</p>
                        </div>
                        <div class="chart-placeholder">
                            📈 Revenue Chart will be displayed here
                        </div>
                    </div>
                    
                    <div class="chart-card">
                        <div class="chart-header">
                            <h3>User Growth</h3>
                            <p>New users per month</p>
                        </div>
                        <div class="chart-placeholder">
                            📊 User growth chart will be displayed here
                        </div>
                    </div>
                </div>
            </div>

            <!-- System Tab -->
            <div id="system-tab" class="tab-content">
                <h3>System Management</h3>
                <div class="quick-actions">
                    <h4>Quick Actions</h4>
                    <div class="actions-grid">
                        <div class="action-item" onclick="backupData()">
                            <div class="action-icon">💾</div>
                            <p>Backup Data</p>
                        </div>
                        <div class="action-item" onclick="updateSystem()">
                            <div class="action-icon">🔄</div>
                            <p>Update System</p>
                        </div>
                        <div class="action-item" onclick="sendNotifications()">
                            <div class="action-icon">📧</div>
                            <p>Send Notifications</p>
                        </div>
                        <div class="action-item" onclick="openSettings()">
                            <div class="action-icon">⚙️</div>
                            <p>System Settings</p>
                        </div>
                    </div>
                </div>

                <div class="quick-actions">
                    <h4>Data Management</h4>
                    <div class="actions-grid">
                        <div class="action-item" onclick="syncData()">
                            <div class="action-icon">🔄</div>
                            <p>Sync Data Sources</p>
                        </div>
                        <div class="action-item" onclick="exportData()">
                            <div class="action-icon">📤</div>
                            <p>Export Data</p>
                        </div>
                        <div class="action-item" onclick="importData()">
                            <div class="action-icon">📥</div>
                            <p>Import Data</p>
                        </div>
                        <div class="action-item" onclick="clearTestData()">
                            <div class="action-icon">🗑️</div>
                            <p>Clear Test Data</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Footer -->
    <footer>
        <div class="footer-content">
            <h3>DMP Business Admin Panel</h3>
            <p>Professional business management system</p>
            
            <div class="footer-links">
                <a href="index.html">Main Site</a>
                <a href="contact.html">Support</a>
                <a href="privacy.html">Privacy</a>
                <a href="terms.html">Terms</a>
            </div>
            
            <p>📞 Admin Support: 9919559898 | 📧 admin@dmpbusiness.com</p>
            <p style="margin-top: 1.5rem;">&copy; 2024 DMP Business. All rights reserved.</p>
        </div>
    </footer>

    <script>
        // Sample data - in a real application, this would come from your backend
        const sampleUsers = [
            { name: "Pawan Gupta", mobile: "09956708456", email: "pawanredmimobileteaching@gmail.com", address: "Ghughuli", registered: "2024-01-15" },
            { name: "Ramesh Kumar", mobile: "9919559898", email: "ramesh@example.com", address: "Lucknow", registered: "2024-01-20" },
            { name: "Sunita Singh", mobile: "9876543210", email: "sunita@example.com", address: "Kanpur", registered: "2024-02-05" },
            { name: "Mohan Lal", mobile: "9856321470", email: "mohan@example.com", address: "Varanasi", registered: "2024-02-10" }
        ];

        const sampleBills = [
            { id: "DMP-0001", customer: "Pawan Gupta", product: "Web Development", amount: 12500.00, date: "2024-01-20" },
            { id: "DMP-0002", customer: "Ramesh Kumar", product: "Mobile App", amount: 18500.00, date: "2024-01-25" },
            { id: "DMP-0003", customer: "Sunita Singh", product: "Consulting", amount: 8300.00, date: "2024-02-08" },
            { id: "DMP-0004", customer: "Mohan Lal", product: "Digital Marketing", amount: 21800.00, date: "2024-02-15" }
        ];

        // Initialize the dashboard
        document.addEventListener('DOMContentLoaded', function() {
            loadData();
            updateStats();
            populateUsersTable();
            populateBillsTable();
        });

        // Load data from localStorage or use sample data
        function loadData() {
            const storedUsers = localStorage.getItem('dmpUsers');
            const storedBills = localStorage.getItem('dmpBills');
            
            if (!storedUsers || !storedBills) {
                // Initialize with sample data if no data exists
                localStorage.setItem('dmpUsers', JSON.stringify(sampleUsers));
                localStorage.setItem('dmpBills', JSON.stringify(sampleBills));
                
                // Show info message about sample data
                document.getElementById('dataStatus').className = 'data-status info';
                document.getElementById('dataStatus').innerHTML = `
                    <i class="fas fa-info-circle"></i>
                    <div>
                        <h3>Sample Data Loaded</h3>
                        <p>This is sample data. <a href="#" onclick="syncData()">Sync with your data sources</a></p>
                    </div>
                `;
            }
        }

        // Update statistics
        function updateStats() {
            const users = JSON.parse(localStorage.getItem('dmpUsers') || '[]');
            const bills = JSON.parse(localStorage.getItem('dmpBills') || '[]');
            
            const totalUsers = users.length;
            const totalBills = bills.length;
            const totalRevenue = bills.reduce((sum, bill) => sum + bill.amount, 0);
            const averageBill = totalBills > 0 ? totalRevenue / totalBills : 0;
            
            document.getElementById('totalUsers').textContent = totalUsers;
            document.getElementById('totalBills').textContent = totalBills;
            document.getElementById('totalRevenue').textContent = `₹${totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
            document.getElementById('averageBill').textContent = `₹${averageBill.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
            document.getElementById('users-count').textContent = totalUsers;
            document.getElementById('bills-count').textContent = totalBills;
        }

        // Populate users table
        function populateUsersTable() {
            const users = JSON.parse(localStorage.getItem('dmpUsers') || '[]');
            const tableBody = document.getElementById('users-table-body');
            
            tableBody.innerHTML = '';
            
            users.forEach(user => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${user.name}</td>
                    <td>${user.mobile}</td>
                    <td>${user.email}</td>
                    <td>${user.address}</td>
                    <td>${user.registered}</td>
                    <td>
                        <button class="action-btn view-btn" onclick="viewUser('${user.mobile}')">View</button>
                        <button class="action-btn delete-btn" onclick="deleteUser('${user.mobile}')">Delete</button>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        }

        // Populate bills table
        function populateBillsTable() {
            const bills = JSON.parse(localStorage.getItem('dmpBills') || '[]');
            const tableBody = document.getElementById('bills-table-body');
            
            tableBody.innerHTML = '';
            
            bills.forEach(bill => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${bill.id}</td>
                    <td>${bill.customer}</td>
                    <td>${bill.product}</td>
                    <td>₹${bill.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                    <td>${bill.date}</td>
                    <td>
                        <button class="action-btn view-btn" onclick="viewBill('${bill.id}')">View</button>
                        <button class="action-btn delete-btn" onclick="deleteBill('${bill.id}')">Delete</button>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        }

        // Tab functionality
        function openTab(tabId) {
            // Hide all tab contents
            document.querySelectorAll('.tab-content').forEach(tab => {
                tab.classList.remove('active');
            });
            
            // Remove active class from all buttons
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Show selected tab
            document.getElementById(tabId).classList.add('active');
            
            // Add active class to clicked button
            event.currentTarget.classList.add('active');
        }

        // Data synchronization function
        function syncData() {
            // Show loading state
            document.getElementById('dataStatus').className = 'data-status info';
            document.getElementById('dataStatus').innerHTML = `
                <i class="fas fa-sync-alt fa-spin"></i>
                <div>
                    <h3>Syncing Data</h3>
                    <p>Please wait while we synchronize your data sources...</p>
                </div>
            `;
            
            // Simulate API call or data processing
            setTimeout(() => {
                // In a real application, this would sync with your backend
                // For now, we'll just show a success message
                document.getElementById('dataStatus').className = 'data-status info';
                document.getElementById('dataStatus').innerHTML = `
                    <i class="fas fa-check-circle"></i>
                    <div>
                        <h3>Data Sync Complete</h3>
                        <p>Your data sources have been successfully synchronized.</p>
                    </div>
                `;
                
                // Refresh the data
                updateStats();
                populateUsersTable();
                populateBillsTable();
            }, 2000);
        }

        // System functions
        function backupData() {
            alert('Data backup functionality would be implemented here.');
        }

        function updateSystem() {
            alert('System update functionality would be implemented here.');
        }

        function sendNotifications() {
            alert('Notification sending functionality would be implemented here.');
        }

        function openSettings() {
            alert('System settings would be opened here.');
        }

        function exportData() {
            const users = JSON.parse(localStorage.getItem('dmpUsers') || '[]');
            const bills = JSON.parse(localStorage.getItem('dmpBills') || '[]');
            
            const data = {
                users: users,
                bills: bills,
                exported: new Date().toISOString()
            };
            
            const dataStr = JSON.stringify(data, null, 2);
            const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
            
            const exportFileDefaultName = 'dmp-business-data.json';
            
            const linkElement = document.createElement('a');
            linkElement.setAttribute('href', dataUri);
            linkElement.setAttribute('download', exportFileDefaultName);
            linkElement.click();
        }

        function importData() {
            alert('Data import functionality would be implemented here.');
        }

        function clearTestData() {
            if (confirm('Are you sure you want to clear all test data? This action cannot be undone.')) {
                localStorage.removeItem('dmpUsers');
                localStorage.removeItem('dmpBills');
                alert('Test data cleared. Reloading...');
                location.reload();
            }
        }

        function confirmLogout() {
            if (confirm('Are you sure you want to logout from admin panel?')) {
                alert('You have been logged out.');
                // In a real application, this would redirect to logout endpoint
                window.location.href = 'admin-login.html';
            }
        }

        function viewUser(mobile) {
            alert(`View details for user with mobile: ${mobile}`);
        }

        function deleteUser(mobile) {
            if (confirm(`Are you sure you want to delete user with mobile: ${mobile}?`)) {
                const users = JSON.parse(localStorage.getItem('dmpUsers') || '[]');
                const updatedUsers = users.filter(user => user.mobile !== mobile);
                localStorage.setItem('dmpUsers', JSON.stringify(updatedUsers));
                populateUsersTable();
                updateStats();
            }
        }

        function viewBill(id) {
            alert(`View details for bill: ${id}`);
        }

        function deleteBill(id) {
            if (confirm(`Are you sure you want to delete bill: ${id}?`)) {
                const bills = JSON.parse(localStorage.getItem('dmpBills') || '[]');
                const updatedBills = bills.filter(bill => bill.id !== id);
                localStorage.setItem('dmpBills', JSON.stringify(updatedBills));
                populateBillsTable();
                updateStats();
            }
        }

        // Auto refresh data every 30 seconds
        setInterval(() => {
            console.log('Data refreshed at: ' + new Date().toLocaleTimeString());
            updateStats();
        }, 30000);
    </script>
</body>
</html>