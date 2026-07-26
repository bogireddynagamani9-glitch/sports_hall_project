/* ============================================================
   Sports Hall Booking Portal — AngularJS Application Logic
   Simulates a ServiceNow Service Portal backed by LocalStorage
   ============================================================ */

(function () {
  'use strict';

  var app = angular.module('sportsHallApp', []);

  /* ============================================================
     DB SERVICE — LocalStorage wrapper (simulates ServiceNow tables)
     ============================================================ */
  app.factory('DBService', function () {
    var KEYS = {
      USERS: 'snh_users',
      COURTS: 'snh_courts',
      BOOKINGS: 'snh_bookings',
      ARCHIVE: 'snh_archive',
      NOTIFICATIONS: 'snh_notifications',
      SESSION: 'snh_session'
    };

    function read(key, fallback) {
      try {
        var raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    }

    function write(key, value) {
      localStorage.setItem(key, JSON.stringify(value));
    }

    function seedIfEmpty() {
      // Seed courts
      if (!localStorage.getItem(KEYS.COURTS)) {
        var courts = [
          {
            id: 'CRT001',
            name: 'Badminton Court 1',
            capacity: 4,
            price: 250,
            description: 'Premium wooden flooring badminton court with professional-grade nets and LED lighting.',
            image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=500&q=80',
            enabled: true
          },
          {
            id: 'CRT002',
            name: 'Basketball Court A',
            capacity: 10,
            price: 400,
            description: 'Full-size indoor hardwood basketball court with digital electronic scoreboard.',
            image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=500&q=80',
            enabled: true
          },
          {
            id: 'CRT003',
            name: 'Tennis Court 1',
            capacity: 4,
            price: 350,
            description: 'Synthetic grass tennis court with floodlights for evening singles or doubles play.',
            image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=500&q=80',
            enabled: true
          },
          {
            id: 'CRT004',
            name: 'Squash Arena',
            capacity: 2,
            price: 300,
            description: 'Air-conditioned glass-back squash court with shock-absorbing flooring.',
            image: 'https://images.unsplash.com/photo-1595435742656-5272d0b3fa82?w=500&q=80',
            enabled: true
          },
          {
            id: 'CRT005',
            name: 'Table Tennis Arena',
            capacity: 4,
            price: 200,
            description: 'Tournament-spec ITTF approved table tennis tables in a dedicated quiet enclosure.',
            image: 'https://images.unsplash.com/photo-1534158914592-062992fbe900?w=500&q=80',
            enabled: true
          },
          {
            id: 'CRT006',
            name: 'Futsal Turf Field',
            capacity: 12,
            price: 550,
            description: 'High-density artificial turf futsal arena suitable for 5v5 or 6v6 matches.',
            image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=500&q=80',
            enabled: true
          }
        ];
        write(KEYS.COURTS, courts);
      }

      // Seed users
      if (!localStorage.getItem(KEYS.USERS)) {
        var users = [
          {
            fullName: 'Alex Morgan',
            email: 'alex@example.com',
            password: 'user123',
            phone: '+1 (555) 234-5678',
            sport: 'Badminton'
          },
          {
            fullName: 'Sarah Jenkins',
            email: 'sarah@example.com',
            password: 'user123',
            phone: '+1 (555) 876-5432',
            sport: 'Tennis'
          }
        ];
        write(KEYS.USERS, users);
      }

      // Seed sample bookings
      if (!localStorage.getItem(KEYS.BOOKINGS)) {
        var today = new Date().toISOString().split('T')[0];
        var sampleBookings = [
          {
            bookingId: 'BKG8849201',
            userEmail: 'alex@example.com',
            userName: 'Alex Morgan',
            courtId: 'CRT001',
            courtName: 'Badminton Court 1',
            date: today,
            slotKey: '18-19',
            timeLabel: '6:00 PM - 7:00 PM',
            players: 4,
            purpose: 'Weekly Friendly Match',
            baseCost: 250,
            peakCharge: 63,
            equipmentCharges: 80,
            equipmentList: ['Racket / Bat Rental Set', 'Shuttlecock / Ball Pack'],
            totalCost: 393,
            status: 'Confirmed',
            createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
            flowStage: 'sms'
          },
          {
            bookingId: 'BKG7391042',
            userEmail: 'sarah@example.com',
            userName: 'Sarah Jenkins',
            courtId: 'CRT003',
            courtName: 'Tennis Court 1',
            date: today,
            slotKey: '19-20',
            timeLabel: '7:00 PM - 8:00 PM',
            players: 2,
            purpose: 'Singles Practice',
            baseCost: 350,
            peakCharge: 88,
            equipmentCharges: 100,
            equipmentList: ['Night Floodlights (Evening)'],
            totalCost: 538,
            status: 'Pending',
            createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
            flowStage: 'submitted'
          }
        ];
        write(KEYS.BOOKINGS, sampleBookings);
      }

      // Seed notifications
      if (!localStorage.getItem(KEYS.NOTIFICATIONS)) {
        var today = new Date().toISOString().split('T')[0];
        var sampleNotifs = [
          {
            id: 'NTF' + Date.now(),
            userEmail: 'alex@example.com',
            type: 'success',
            subject: 'Booking Confirmed Successfully',
            message: 'Your booking BKG8849201 for Badminton Court 1 on ' + today + ' (6:00 PM - 7:00 PM) has been confirmed.',
            bookingId: 'BKG8849201',
            read: false,
            timestamp: new Date(Date.now() - 3600000 * 4).toISOString()
          },
          {
            id: 'NTF' + (Date.now() + 1),
            userEmail: 'sarah@example.com',
            type: 'info',
            subject: 'Booking Submitted',
            message: 'Your booking BKG7391042 for Tennis Court 1 on ' + today + ' (7:00 PM - 8:00 PM) is pending manager approval.',
            bookingId: 'BKG7391042',
            read: false,
            timestamp: new Date(Date.now() - 3600000 * 2).toISOString()
          }
        ];
        write(KEYS.NOTIFICATIONS, sampleNotifs);
      }
    }

    seedIfEmpty();

    return {
      KEYS: KEYS,
      getUsers: function () { return read(KEYS.USERS, []); },
      saveUsers: function (users) { write(KEYS.USERS, users); },

      getCourts: function () { return read(KEYS.COURTS, []); },
      saveCourts: function (courts) { write(KEYS.COURTS, courts); },

      getBookings: function () { return read(KEYS.BOOKINGS, []); },
      saveBookings: function (bookings) { write(KEYS.BOOKINGS, bookings); },

      getArchive: function () { return read(KEYS.ARCHIVE, []); },
      saveArchive: function (arc) { write(KEYS.ARCHIVE, arc); },

      getNotifications: function () { return read(KEYS.NOTIFICATIONS, []); },
      saveNotifications: function (n) { write(KEYS.NOTIFICATIONS, n); },

      getSession: function () { return read(KEYS.SESSION, null); },
      saveSession: function (s) { write(KEYS.SESSION, s); },
      clearSession: function () { localStorage.removeItem(KEYS.SESSION); }
    };
  });

  /* ============================================================
     MAIN CONTROLLER
     ============================================================ */
  app.controller('MainController', ['$scope', '$timeout', '$interval', 'DBService', function ($scope, $timeout, $interval, DBService) {
    var vm = this;

    var ADMIN_EMAIL = 'admin@sportshall.com';
    var ADMIN_PASSWORD = 'admin123';
    var ADMIN_NAME = 'System Administrator';

    // ---------------- State ----------------
    vm.currentView = 'login';
    vm.loginRole = 'user';
    vm.loginData = { email: '', password: '' };
    vm.signupData = { fullName: '', email: '', password: '', confirmPassword: '' };
    vm.loginError = '';
    vm.signupError = '';
    vm.session = null;
    vm.toasts = [];

    vm.courts = [];
    vm.bookings = [];
    vm.archivedBookings = [];
    vm.notifications = [];

    vm.todayDate = new Date().toISOString().split('T')[0];

    // Booking form state
    vm.bookingForm = { court: null, date: '', slot: null, players: 1, purpose: '', selectedEquipment: {} };
    vm.bookingError = '';
    vm.costEstimate = { base: 0, peak: 0, equipment: 0, total: 0 };

    // Equipment add-on options
    vm.equipmentOptions = [
      { id: 'racket', name: 'Racket / Bat Rental Set', price: 50, icon: 'fa-table-tennis-paddle-ball' },
      { id: 'shuttle', name: 'Shuttlecock / Ball Pack', price: 30, icon: 'fa-volleyball' },
      { id: 'shoes', name: 'Non-Marking Indoor Shoes', price: 40, icon: 'fa-shoe-prints' },
      { id: 'lights', name: 'Night Floodlights (Evening)', price: 100, icon: 'fa-lightbulb' },
      { id: 'locker', name: 'Personal Locker Pass', price: 20, icon: 'fa-lock' }
    ];

    // Admin Court Form
    vm.courtForm = {};

    // Ticket Modal State
    vm.ticketBooking = null;

    // Profile Form State
    vm.profileForm = { fullName: '', email: '', phone: '', sport: '', newPassword: '', confirmPassword: '' };
    vm.profileMsg = '';
    vm.profileErr = '';

    // Search and Filter State
    vm.adminSearch = '';
    vm.adminFilterCourt = '';
    vm.adminFilterDate = '';
    vm.userSearch = '';

    // Flow Designer State
    vm.flowSelectedBooking = null;
    vm.flowSteps = [
      { key: 'submitted', label: '1. Booking Submitted', icon: 'fa-file-circle-plus', desc: 'Request logged into ServiceNow portal database.' },
      { key: 'conflict', label: '2. Conflict Check', icon: 'fa-magnifying-glass', desc: 'Automated double-booking & slot validation check.' },
      { key: 'approval', label: '3. Manager Approval', icon: 'fa-user-check', desc: 'Admin review and authorization.' },
      { key: 'payment', label: '4. Payment Verification', icon: 'fa-credit-card', desc: 'Fee breakdown and payment ledger updated.' },
      { key: 'confirmation', label: '5. Confirmation Issued', icon: 'fa-circle-check', desc: 'Booking confirmed and Entry Pass QR generated.' },
      { key: 'sms', label: '6. Dispatch Alerts', icon: 'fa-comment-sms', desc: 'Email notification and SMS alert sent to user.' }
    ];
    vm.flowSimulating = false;

    // Scheduled Jobs Console State
    vm.jobLogs = [];
    vm.autoCronEnabled = false;
    var cronTimer = null;
    vm.scheduledJobs = [
      { key: 'maintenance', name: 'Nightly Maintenance', description: 'Runs system health, session cleanup & data integrity checks.', schedule: 'Daily @ 02:00 AM', icon: 'fa-screwdriver-wrench', status: 'idle' },
      { key: 'expire', name: 'Expired Pending Bookings', description: 'Auto-expires pending bookings whose slot time has passed.', schedule: 'Every 1 hour', icon: 'fa-hourglass-end', status: 'idle' },
      { key: 'reminders', name: 'Reminder Notifications', description: 'Sends email & portal reminders for upcoming confirmed slots.', schedule: 'Every 6 hours', icon: 'fa-bell', status: 'idle' },
      { key: 'cleanup', name: 'Booking Archival Cleanup', description: 'Archives cancelled & rejected records older than 7 days.', schedule: 'Weekly @ Sunday', icon: 'fa-broom', status: 'idle' },
      { key: 'cache', name: 'Service Portal Cache Refresh', description: 'Re-indexes sports catalog & court availability widgets.', schedule: 'Every 15 minutes', icon: 'fa-rotate', status: 'idle' }
    ];

    // Knowledge Base Articles
    vm.kbArticles = [
      {
        id: 'KB001',
        title: 'Sports Hall Operating Hours & Access Rules',
        category: 'Facility Guidelines',
        readTime: '2 min read',
        icon: 'fa-clock',
        summary: 'Detailed operating hours, entry requirements, non-marking shoe policy, and court decorum.',
        content: 'Our Sports Hall operates daily from 8:00 AM to 10:00 PM. All players must present their digital QR Entry Pass at the reception desk prior to court entry. Non-marking indoor athletic shoes are strictly mandatory on all wooden and synthetic courts. Outside food, gum, and glass containers are strictly prohibited inside court playing areas.'
      },
      {
        id: 'KB002',
        title: 'Booking Cancellation & Refund Policy',
        category: 'Billing & Refunds',
        readTime: '3 min read',
        icon: 'fa-receipt',
        summary: 'Refund calculations, cancellation fee percentages, and automated refund timelines.',
        content: 'Bookings may be cancelled directly from the "My Bookings" tab. For pending bookings, cancellation is processed with a nominal 5% administrative fee. For confirmed bookings, cancellations made more than 2 hours before the start time incur a 20% cancellation fee. Refunds are credited back to the original payment method within 24 hours.'
      },
      {
        id: 'KB003',
        title: 'Equipment Rental & Locker Guidelines',
        category: 'Services',
        readTime: '2 min read',
        icon: 'fa-table-tennis-paddle-ball',
        summary: 'How to reserve rackets, shuttlecocks, balls, floodlights, and secure personal lockers.',
        content: 'Equipment rental options can be added directly during court reservation. Rental items must be collected from the sports equipment desk 10 minutes before your slot begins. Personal locker passes provide 1-day access to digital lock cubbies in the changing rooms.'
      },
      {
        id: 'KB004',
        title: 'Peak Hour Pricing & Peak Slot Discounts',
        category: 'Pricing',
        readTime: '2 min read',
        icon: 'fa-tag',
        summary: 'Understanding peak hour surcharges (6:00 PM - 9:00 PM) and off-peak student rates.',
        content: 'Peak hours apply between 6:00 PM and 9:00 PM daily due to high demand, attracting a 25% peak surcharge over base court rates. Off-peak slots (8:00 AM - 5:00 PM) offer standard base rates without additional peak fees.'
      }
    ];
    vm.selectedKbArticle = null;

    // Time slots 08:00 - 22:00 (14 hourly slots)
    vm.timeSlots = buildTimeSlots();
    function buildTimeSlots() {
      var slots = [];
      var startHour = 8;
      var endHour = 22;
      for (var h = startHour; h < endHour; h++) {
        var from = formatHour(h);
        var to = formatHour(h + 1);
        slots.push({
          key: h + '-' + (h + 1),
          startHour: h,
          endHour: h + 1,
          label: from + ' - ' + to
        });
      }
      return slots;
    }
    function formatHour(h) {
      var period = h >= 12 ? 'PM' : 'AM';
      var display = h % 12 === 0 ? 12 : h % 12;
      return display + ':00 ' + period;
    }

    /* ============================================================
       INIT
       ============================================================ */
    function init() {
      vm.courts = DBService.getCourts();
      vm.bookings = DBService.getBookings();
      vm.archivedBookings = DBService.getArchive();
      vm.notifications = DBService.getNotifications();

      var session = DBService.getSession();
      if (session) {
        vm.session = session;
        vm.currentView = session.role === 'admin' ? 'adminDashboard' : 'dashboard';
        syncProfileForm();
      } else {
        vm.currentView = 'login';
      }

      logLine('Sports Hall Portal system initialized successfully.');
    }

    /* ============================================================
       NAVIGATION
       ============================================================ */
    vm.goTo = function (view) {
      vm.currentView = view;
      vm.loginError = '';
      vm.signupError = '';
      window.scrollTo(0, 0);
      if (view === 'profile') syncProfileForm();
    };

    vm.setLoginRole = function (role) {
      vm.loginRole = role;
      vm.loginError = '';
    };

    vm.viewTitle = function () {
      var titles = {
        dashboard: 'Dashboard',
        courts: 'Reserve Court',
        booking: 'New Booking',
        myBookings: 'My Bookings',
        notifications: 'Notifications',
        profile: 'My Profile',
        kb: 'Knowledge Base',
        adminDashboard: 'Administrator Dashboard',
        pendingApprovals: 'Pending Approvals',
        approvedBookings: 'Approved Bookings',
        rejectedBookings: 'Rejected Bookings',
        reports: 'Reports & Analytics',
        manageCourts: 'Manage Courts',
        scheduledJobs: 'Scheduled Jobs Console',
        flowDesigner: 'Flow Designer'
      };
      return titles[vm.currentView] || 'Sports Hall Booking';
    };

    vm.viewSubtitle = function () {
      var subs = {
        dashboard: 'Overview of your court reservations, status alerts & popular facilities',
        courts: 'Browse available sports courts and select your preferred slot',
        booking: 'Customize rental equipment, inspect charges and confirm reservation',
        myBookings: 'Track, view entry passes, or manage your bookings',
        notifications: 'Your booking updates, reminders, and system notifications',
        profile: 'Manage your account profile details and security settings',
        kb: 'Service Portal guides, rules, pricing structures and FAQs',
        adminDashboard: 'Facility booking metrics, revenue analytics, and pending requests',
        pendingApprovals: 'Review and approve user court reservation requests',
        approvedBookings: 'View confirmed reservations and digital entry passes',
        rejectedBookings: 'Log of declined or expired booking requests',
        reports: 'Facility utilization, court revenue, and popular sports analytics',
        manageCourts: 'Add, update pricing, upload images or toggle court status',
        scheduledJobs: 'Simulated ServiceNow background cron job execution console',
        flowDesigner: 'Visual workflow engine simulating booking approval stages'
      };
      return subs[vm.currentView] || '';
    };

    /* ============================================================
       QUICK DEMO LOGIN
       ============================================================ */
    vm.quickLogin = function (role, email) {
      vm.loginRole = role;
      if (role === 'admin') {
        vm.loginData.email = ADMIN_EMAIL;
        vm.loginData.password = ADMIN_PASSWORD;
      } else {
        vm.loginData.email = email;
        vm.loginData.password = 'user123';
      }
      vm.login();
    };

    /* ============================================================
       AUTH — LOGIN / SIGNUP / LOGOUT
       ============================================================ */
    vm.login = function () {
      vm.loginError = '';
      var email = (vm.loginData.email || '').trim().toLowerCase();
      var password = vm.loginData.password || '';

      if (!email || !password) {
        vm.loginError = 'Please enter both email and password.';
        return;
      }

      if (vm.loginRole === 'admin') {
        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
          vm.session = { role: 'admin', email: ADMIN_EMAIL, fullName: ADMIN_NAME, phone: '+1 (555) 000-1111', sport: 'Management' };
          DBService.saveSession(vm.session);
          vm.loginData = { email: '', password: '' };
          vm.goTo('adminDashboard');
          showToast('success', 'Welcome Back', 'Logged in as Administrator.');
        } else {
          vm.loginError = 'Invalid administrator credentials.';
        }
        return;
      }

      // User login
      var users = DBService.getUsers();
      var found = users.find(function (u) { return u.email === email; });

      if (!found) {
        vm.loginError = 'No account found with this email. Please sign up or use Quick Demo.';
        return;
      }
      if (found.password !== password) {
        vm.loginError = 'Incorrect password. Please try again.';
        return;
      }

      vm.session = { role: 'user', email: found.email, fullName: found.fullName, phone: found.phone || '', sport: found.sport || 'Badminton' };
      DBService.saveSession(vm.session);
      vm.loginData = { email: '', password: '' };
      vm.goTo('dashboard');
      showToast('success', 'Welcome Back', 'Logged in as ' + found.fullName + '.');
    };

    vm.signup = function () {
      vm.signupError = '';
      var data = vm.signupData;

      if (!data.fullName || !data.email || !data.password || !data.confirmPassword) {
        vm.signupError = 'All fields are required.';
        return;
      }
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        vm.signupError = 'Please enter a valid email address.';
        return;
      }
      if (data.password.length < 6) {
        vm.signupError = 'Password must be at least 6 characters.';
        return;
      }
      if (data.password !== data.confirmPassword) {
        vm.signupError = 'Passwords do not match.';
        return;
      }

      var email = data.email.trim().toLowerCase();
      if (email === ADMIN_EMAIL) {
        vm.signupError = 'This email address is reserved for Administrator access.';
        return;
      }

      var users = DBService.getUsers();
      var duplicate = users.some(function (u) { return u.email === email; });
      if (duplicate) {
        vm.signupError = 'An account with this email already exists.';
        return;
      }

      var newUser = {
        fullName: data.fullName.trim(),
        email: email,
        password: data.password,
        phone: '+1 (555) ' + Math.floor(100 + Math.random() * 900) + '-' + Math.floor(1000 + Math.random() * 9000),
        sport: 'Badminton'
      };

      users.push(newUser);
      DBService.saveUsers(users);

      vm.signupData = { fullName: '', email: '', password: '', confirmPassword: '' };
      showToast('success', 'Account Created', 'Registration successful! You can now log in.');
      vm.goTo('login');
      vm.loginRole = 'user';
    };

    vm.logout = function () {
      DBService.clearSession();
      vm.session = null;
      vm.loginRole = 'user';
      if (cronTimer) { $interval.cancel(cronTimer); cronTimer = null; vm.autoCronEnabled = false; }
      vm.goTo('login');
    };

    /* ============================================================
       PROFILE MANAGEMENT
       ============================================================ */
    function syncProfileForm() {
      if (!vm.session) return;
      vm.profileForm = {
        fullName: vm.session.fullName || '',
        email: vm.session.email || '',
        phone: vm.session.phone || '',
        sport: vm.session.sport || 'Badminton',
        newPassword: '',
        confirmPassword: ''
      };
      vm.profileMsg = '';
      vm.profileErr = '';
    }

    vm.updateProfile = function () {
      vm.profileMsg = '';
      vm.profileErr = '';
      if (!vm.profileForm.fullName.trim()) {
        vm.profileErr = 'Full Name cannot be empty.';
        return;
      }

      vm.session.fullName = vm.profileForm.fullName.trim();
      vm.session.phone = vm.profileForm.phone;
      vm.session.sport = vm.profileForm.sport;

      DBService.saveSession(vm.session);

      if (vm.session.role === 'user') {
        var users = DBService.getUsers();
        var match = users.find(function (u) { return u.email === vm.session.email; });
        if (match) {
          match.fullName = vm.session.fullName;
          match.phone = vm.session.phone;
          match.sport = vm.session.sport;
          DBService.saveUsers(users);
        }
      }

      vm.profileMsg = 'Profile updated successfully!';
      showToast('success', 'Profile Updated', 'Your profile details have been saved.');
    };

    vm.changePassword = function () {
      vm.profileMsg = '';
      vm.profileErr = '';
      var f = vm.profileForm;
      if (!f.newPassword || f.newPassword.length < 6) {
        vm.profileErr = 'Password must be at least 6 characters long.';
        return;
      }
      if (f.newPassword !== f.confirmPassword) {
        vm.profileErr = 'Passwords do not match.';
        return;
      }

      if (vm.session.role === 'user') {
        var users = DBService.getUsers();
        var match = users.find(function (u) { return u.email === vm.session.email; });
        if (match) {
          match.password = f.newPassword;
          DBService.saveUsers(users);
        }
      }

      f.newPassword = '';
      f.confirmPassword = '';
      vm.profileMsg = 'Password changed successfully!';
      showToast('success', 'Password Updated', 'Your account password has been updated.');
    };

    /* ============================================================
       NOTIFICATIONS / TOASTS
       ============================================================ */
    function showToast(type, title, message) {
      var toast = { type: type, title: title, message: message, id: Date.now() + Math.random() };
      vm.toasts.push(toast);
      $timeout(function () {
        vm.toasts = vm.toasts.filter(function (t) { return t.id !== toast.id; });
      }, 4200);
    }

    function addNotification(userEmail, type, subject, message, bookingId) {
      var n = {
        id: 'NTF' + Date.now() + Math.floor(Math.random() * 1000),
        userEmail: userEmail,
        type: type, // success | info | warning | error
        subject: subject,
        message: message,
        bookingId: bookingId || null,
        read: false,
        timestamp: new Date().toISOString()
      };
      vm.notifications.unshift(n);
      DBService.saveNotifications(vm.notifications);
    }

    vm.myNotifications = function () {
      if (!vm.session) return [];
      return vm.notifications.filter(function (n) { return n.userEmail === vm.session.email; });
    };

    vm.unreadNotificationsCount = function () {
      return vm.myNotifications().filter(function (n) { return !n.read; }).length;
    };

    vm.markAllNotificationsRead = function () {
      vm.myNotifications().forEach(function (n) { n.read = true; });
      DBService.saveNotifications(vm.notifications);
      showToast('info', 'Notifications', 'All notifications marked as read.');
    };

    vm.clearNotifications = function () {
      vm.notifications = vm.notifications.filter(function (n) { return n.userEmail !== vm.session.email; });
      DBService.saveNotifications(vm.notifications);
      showToast('info', 'Notifications Cleared', 'Your notification inbox has been cleared.');
    };

    /* ============================================================
       COURTS
       ============================================================ */
    function persistCourts() {
      DBService.saveCourts(vm.courts);
    }

    vm.startBooking = function (court) {
      vm.bookingForm = {
        court: court,
        date: vm.todayDate,
        slot: null,
        players: 1,
        purpose: '',
        selectedEquipment: {}
      };
      vm.bookingError = '';
      vm.costEstimate = { base: 0, peak: 0, equipment: 0, total: 0 };
      vm.goTo('booking');
    };

    /* ============================================================
       SLOTS & VALIDATION
       ============================================================ */
    vm.refreshSlots = function () {
      vm.bookingForm.slot = null;
      calculateCost();
    };

    vm.slotStatus = function (slot) {
      if (!vm.bookingForm.date || !vm.bookingForm.court) return 'available';

      var selectedDateStr = vm.bookingForm.date;
      var todayStr = new Date().toISOString().split('T')[0];

      // Block past dates
      if (selectedDateStr < todayStr) return 'past';

      // If selected date is today, check if slot start hour has already passed
      if (selectedDateStr === todayStr) {
        var currentHour = new Date().getHours();
        if (slot.startHour <= currentHour) return 'past';
      }

      // Check existing bookings conflict
      var match = vm.bookings.find(function (b) {
        return b.courtId === vm.bookingForm.court.id &&
               b.date === selectedDateStr &&
               b.slotKey === slot.key &&
               (b.status === 'Pending' || b.status === 'Approved' || b.status === 'Confirmed');
      });

      if (!match) return 'available';
      if (match.status === 'Pending' || match.status === 'Approved') return 'pending';
      return 'booked';
    };

    vm.slotClass = function (slot) {
      var status = vm.slotStatus(slot);
      var classes = {
        'slot-available': status === 'available',
        'slot-pending': status === 'pending',
        'slot-booked': status === 'booked',
        'slot-past': status === 'past'
      };
      if (vm.bookingForm.slot && vm.bookingForm.slot.key === slot.key) {
        classes = { 'slot-selected': true };
      }
      return classes;
    };

    vm.selectSlot = function (slot) {
      if (vm.slotStatus(slot) !== 'available') return;
      vm.bookingForm.slot = slot;
      calculateCost();
    };

    /* ============================================================
       EQUIPMENT & COST CALCULATION
       ============================================================ */
    vm.toggleEquipment = function (eqId) {
      vm.bookingForm.selectedEquipment[eqId] = !vm.bookingForm.selectedEquipment[eqId];
      calculateCost();
    };

    function calculateCost() {
      var court = vm.bookingForm.court;
      var slot = vm.bookingForm.slot;
      if (!court || !slot) {
        vm.costEstimate = { base: 0, peak: 0, equipment: 0, total: 0 };
        return;
      }

      var base = court.price;
      // Peak hours: 6 PM (18) to 9 PM (21)
      var isPeak = slot.startHour >= 18 && slot.startHour < 21;
      var peak = isPeak ? Math.round(base * 0.25) : 0;

      // Equipment cost calculation based on user selections
      var equipmentCost = 0;
      vm.equipmentOptions.forEach(function (eq) {
        if (vm.bookingForm.selectedEquipment[eq.id]) {
          equipmentCost += eq.price;
        }
      });

      var total = base + peak + equipmentCost;

      vm.costEstimate = { base: base, peak: peak, equipment: equipmentCost, total: total };
    }

    $scope.$watch(function () { return vm.bookingForm.players; }, function (nv, ov) {
      if (nv !== ov && vm.bookingForm.slot) calculateCost();
    });

    /* ============================================================
       SUBMIT BOOKING
       ============================================================ */
    vm.submitBooking = function () {
      vm.bookingError = '';
      var f = vm.bookingForm;

      if (!f.date) { vm.bookingError = 'Please select a booking date.'; return; }
      if (f.date < vm.todayDate) { vm.bookingError = 'Booking date cannot be in the past.'; return; }
      if (!f.slot) { vm.bookingError = 'Please select an available time slot.'; return; }
      if (vm.slotStatus(f.slot) !== 'available') { vm.bookingError = 'This time slot is no longer available. Please select another slot.'; return; }
      if (!f.players || f.players < 1) { vm.bookingError = 'Please enter a valid number of players.'; return; }
      if (f.players > f.court.capacity) { vm.bookingError = 'Number of players exceeds court capacity (' + f.court.capacity + ').'; return; }
      if (!f.purpose || !f.purpose.trim()) { vm.bookingError = 'Please specify the purpose of booking.'; return; }

      calculateCost();

      // Collect selected equipment names
      var selectedEqList = [];
      vm.equipmentOptions.forEach(function (eq) {
        if (f.selectedEquipment[eq.id]) {
          selectedEqList.push(eq.name);
        }
      });

      var bookingId = generateBookingId();
      var booking = {
        bookingId: bookingId,
        userEmail: vm.session.email,
        userName: vm.session.fullName,
        courtId: f.court.id,
        courtName: f.court.name,
        date: f.date,
        slotKey: f.slot.key,
        timeLabel: f.slot.label,
        players: f.players,
        purpose: f.purpose.trim(),
        baseCost: vm.costEstimate.base,
        peakCharge: vm.costEstimate.peak,
        equipmentCharges: vm.costEstimate.equipment,
        equipmentList: selectedEqList,
        totalCost: vm.costEstimate.total,
        status: 'Pending',
        createdAt: new Date().toISOString(),
        flowStage: 'submitted'
      };

      vm.bookings.unshift(booking);
      DBService.saveBookings(vm.bookings);

      addNotification(vm.session.email, 'info', 'Booking Submitted',
        'Your booking ' + bookingId + ' for ' + f.court.name + ' on ' + f.date + ' (' + f.slot.label + ') has been submitted and is pending approval.', bookingId);

      showToast('success', 'Booking Submitted', 'Booking ID: ' + bookingId + ' — awaiting manager approval.');
      vm.goTo('myBookings');
    };

    function generateBookingId() {
      var existing = DBService.getBookings().map(function (b) { return b.bookingId; });
      var id;
      do {
        var num = Math.floor(1000000 + Math.random() * 8999999);
        id = 'BKG' + num;
      } while (existing.indexOf(id) !== -1);
      return id;
    }

    /* ============================================================
       MY BOOKINGS & SEARCH (USER)
       ============================================================ */
    vm.myBookings = function () {
      if (!vm.session) return [];
      var userList = vm.bookings.filter(function (b) { return b.userEmail === vm.session.email; });
      if (!vm.userSearch) return userList;
      var q = vm.userSearch.toLowerCase();
      return userList.filter(function (b) {
        return b.bookingId.toLowerCase().indexOf(q) !== -1 ||
               b.courtName.toLowerCase().indexOf(q) !== -1 ||
               b.status.toLowerCase().indexOf(q) !== -1 ||
               b.date.indexOf(q) !== -1;
      });
    };

    vm.countMyStatus = function (status) {
      if (!vm.session) return 0;
      return vm.bookings.filter(function (b) { return b.userEmail === vm.session.email && b.status === status; }).length;
    };

    vm.statusClass = function (status) {
      return 'status-' + (status || '').toLowerCase();
    };

    /* ============================================================
       E-TICKET PASS MODAL
       ============================================================ */
    vm.openTicket = function (booking) {
      vm.ticketBooking = booking;
    };

    vm.closeTicket = function () {
      vm.ticketBooking = null;
    };

    vm.printTicket = function () {
      window.print();
    };

    /* ============================================================
       CANCELLATION
       ============================================================ */
    vm.cancelBooking = function (booking) {
      if (booking.status !== 'Pending' && booking.status !== 'Confirmed') return;

      var cancelFeePercent = booking.status === 'Confirmed' ? 0.2 : 0.05;
      var cancelFee = Math.round(booking.totalCost * cancelFeePercent);
      var refund = booking.totalCost - cancelFee;

      booking.status = 'Cancelled';
      booking.cancelFee = cancelFee;
      booking.refund = refund;
      booking.flowStage = 'cancelled';

      DBService.saveBookings(vm.bookings);

      addNotification(booking.userEmail, 'warning', 'Booking Cancelled',
        'Booking ' + booking.bookingId + ' has been cancelled. Fee: ₹' + cancelFee + ', Refund: ₹' + refund + '.', booking.bookingId);

      showToast('info', 'Booking Cancelled', 'Refund of ₹' + refund + ' will be processed.');
    };

    /* ============================================================
       ADMIN — BOOKING SEARCH & QUERIES
       ============================================================ */
    function filterAdminBookings(list) {
      return list.filter(function (b) {
        var matchSearch = true;
        if (vm.adminSearch) {
          var q = vm.adminSearch.toLowerCase();
          matchSearch = b.bookingId.toLowerCase().indexOf(q) !== -1 ||
                        b.userName.toLowerCase().indexOf(q) !== -1 ||
                        b.userEmail.toLowerCase().indexOf(q) !== -1 ||
                        b.courtName.toLowerCase().indexOf(q) !== -1;
        }
        var matchCourt = !vm.adminFilterCourt || b.courtId === vm.adminFilterCourt;
        var matchDate = !vm.adminFilterDate || b.date === vm.adminFilterDate;
        return matchSearch && matchCourt && matchDate;
      });
    }

    vm.pendingBookings = function () {
      return filterAdminBookings(vm.bookings.filter(function (b) { return b.status === 'Pending'; }));
    };

    vm.approvedAndConfirmedBookings = function () {
      return filterAdminBookings(vm.bookings.filter(function (b) { return b.status === 'Approved' || b.status === 'Confirmed'; }));
    };

    vm.rejectedBookingsList = function () {
      return filterAdminBookings(vm.bookings.filter(function (b) { return b.status === 'Rejected' || b.status === 'Expired'; }));
    };

    vm.countStatus = function (status) {
      return vm.bookings.filter(function (b) { return b.status === status; }).length;
    };

    /* ============================================================
       APPROVAL WORKFLOW ENGINE
       ============================================================ */
    vm.approveBooking = function (booking) {
      booking.status = 'Approved';
      booking.flowStage = 'approval';
      DBService.saveBookings(vm.bookings);

      addNotification(booking.userEmail, 'info', 'Booking Approved by Manager',
        'Your booking ' + booking.bookingId + ' for ' + booking.courtName + ' has been approved. Processing payment & confirmation pass...', booking.bookingId);
      showToast('info', 'Booking Approved', booking.bookingId + ' approved. Advancing flow stages...');

      // Advance through approval flow stages automatically
      $timeout(function () {
        booking.flowStage = 'payment';
        DBService.saveBookings(vm.bookings);
      }, 800);

      $timeout(function () {
        booking.status = 'Confirmed';
        booking.flowStage = 'confirmation';
        DBService.saveBookings(vm.bookings);

        addNotification(booking.userEmail, 'success', 'Booking Confirmed Successfully',
          'Great news! Your booking ' + booking.bookingId + ' for ' + booking.courtName + ' on ' + booking.date + ' (' + booking.timeLabel + ') is Confirmed. Digital QR Entry Pass issued.', booking.bookingId);
      }, 1600);

      $timeout(function () {
        booking.flowStage = 'sms';
        DBService.saveBookings(vm.bookings);
        showToast('success', 'Flow Complete', booking.bookingId + ' confirmed and SMS alerts sent.');
      }, 2400);
    };

    vm.rejectBooking = function (booking) {
      booking.status = 'Rejected';
      booking.flowStage = 'rejected';
      DBService.saveBookings(vm.bookings);

      addNotification(booking.userEmail, 'error', 'Booking Request Declined',
        'Unfortunately, your booking request ' + booking.bookingId + ' for ' + booking.courtName + ' on ' + booking.date + ' was declined by the Manager.', booking.bookingId);
      showToast('error', 'Booking Rejected', booking.bookingId + ' has been rejected.');
    };

    /* ============================================================
       REPORTS
       ============================================================ */
    vm.totalRevenue = function () {
      return vm.bookings
        .filter(function (b) { return b.status === 'Confirmed'; })
        .reduce(function (sum, b) { return sum + (b.totalCost || 0); }, 0);
    };

    vm.popularCourt = function () {
      var counts = {};
      vm.bookings.forEach(function (b) { counts[b.courtName] = (counts[b.courtName] || 0) + 1; });
      var top = null, max = 0;
      Object.keys(counts).forEach(function (name) {
        if (counts[name] > max) { max = counts[name]; top = name; }
      });
      return top || '—';
    };

    vm.revenueByCourt = function (court) {
      return vm.bookings
        .filter(function (b) { return b.courtId === court.id && b.status === 'Confirmed'; })
        .reduce(function (sum, b) { return sum + (b.totalCost || 0); }, 0);
    };

    vm.revenuePercent = function (court) {
      var total = vm.totalRevenue();
      if (total === 0) return 0;
      return Math.round((vm.revenueByCourt(court) / total) * 100);
    };

    vm.bookingsCountByCourt = function (court) {
      return vm.bookings.filter(function (b) { return b.courtId === court.id; }).length;
    };

    var chartColors = ['#6d5dfc', '#22d3ee', '#ff6a88', '#2ee6a8', '#ffb84d', '#4fb2ff'];
    vm.courtColor = function (index) {
      return chartColors[index % chartColors.length];
    };

    /* ============================================================
       MANAGE COURTS (ADMIN)
       ============================================================ */
    vm.resetCourtForm = function () {
      vm.courtForm = { id: null, name: '', capacity: '', price: '', description: '', image: '', enabled: true };
    };
    vm.resetCourtForm();

    vm.saveCourt = function () {
      var f = vm.courtForm;
      if (!f.name || !f.capacity || !f.price) {
        showToast('error', 'Missing Fields', 'Please fill in name, capacity and price.');
        return;
      }

      if (f.id) {
        var existing = vm.courts.find(function (c) { return c.id === f.id; });
        if (existing) {
          existing.name = f.name;
          existing.capacity = f.capacity;
          existing.price = f.price;
          existing.description = f.description;
          existing.image = f.image || existing.image;
        }
        showToast('success', 'Court Updated', f.name + ' updated successfully.');
      } else {
        var newCourt = {
          id: 'CRT' + Date.now(),
          name: f.name,
          capacity: f.capacity,
          price: f.price,
          description: f.description || 'A modern sports facility with climate control.',
          image: f.image || 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&q=80',
          enabled: true
        };
        vm.courts.push(newCourt);
        showToast('success', 'Court Added', f.name + ' added to portal catalog.');
      }

      persistCourts();
      vm.resetCourtForm();
    };

    vm.editCourt = function (court) {
      vm.courtForm = angular.copy(court);
      window.scrollTo(0, 0);
    };

    vm.toggleCourt = function (court) {
      court.enabled = !court.enabled;
      persistCourts();
      showToast('info', court.enabled ? 'Court Enabled' : 'Court Disabled', court.name + ' status updated.');
    };

    vm.deleteCourt = function (court) {
      vm.courts = vm.courts.filter(function (c) { return c.id !== court.id; });
      persistCourts();
      showToast('warning', 'Court Deleted', court.name + ' deleted from catalog.');
    };

    /* ============================================================
       SCHEDULED JOBS ENGINE & CONSOLE
       ============================================================ */
    function logLine(text) {
      var time = new Date().toLocaleTimeString();
      vm.jobLogs.unshift({ time: time, text: text });
      if (vm.jobLogs.length > 60) vm.jobLogs.pop();
    }

    vm.runJob = function (job) {
      job.status = 'running';
      logLine('Executing scheduled job "' + job.name + '"...');

      $timeout(function () {
        var result = executeJob(job);
        job.status = 'done';
        logLine('Job "' + job.name + '" completed successfully — ' + result);
        $timeout(function () { job.status = 'idle'; }, 3000);
      }, 1000);
    };

    function executeJob(job) {
      switch (job.key) {
        case 'maintenance':
          logLine('Scanning database tables (users, courts, bookings, notifications)...');
          logLine('Health Check: ' + vm.courts.length + ' courts, ' + vm.bookings.length + ' bookings verified.');
          return '0 corrupt records, system integrity 100%.';

        case 'expire':
          var today = new Date().toISOString().split('T')[0];
          var currentHour = new Date().getHours();
          var expiredCount = 0;

          vm.bookings.forEach(function (b) {
            if (b.status === 'Pending') {
              var isPastDate = b.date < today;
              var isPastSlotToday = b.date === today && parseInt(b.slotKey.split('-')[0], 10) <= currentHour;
              if (isPastDate || isPastSlotToday) {
                b.status = 'Rejected';
                b.flowStage = 'expired';
                expiredCount++;
                addNotification(b.userEmail, 'warning', 'Booking Expired',
                  'Your pending booking ' + b.bookingId + ' for ' + b.courtName + ' expired because the slot time passed without manager approval.', b.bookingId);
              }
            }
          });
          if (expiredCount > 0) DBService.saveBookings(vm.bookings);
          logLine(expiredCount + ' expired pending booking request(s) processed.');
          return expiredCount + ' booking(s) auto-expired.';

        case 'reminders':
          var confirmedBookings = vm.bookings.filter(function (b) { return b.status === 'Confirmed'; });
          var reminderCount = 0;
          confirmedBookings.forEach(function (b) {
            reminderCount++;
            addNotification(b.userEmail, 'info', 'Reminder: Upcoming Court Booking',
              'Friendly reminder! You have a confirmed reservation ' + b.bookingId + ' for ' + b.courtName + ' on ' + b.date + ' (' + b.timeLabel + '). Please arrive 10 mins early.', b.bookingId);
          });
          logLine('Dispatched booking reminders for ' + reminderCount + ' confirmed user(s).');
          return reminderCount + ' reminder notification(s) sent.';

        case 'cleanup':
          var activeBookings = [];
          var archivedCount = 0;

          vm.bookings.forEach(function (b) {
            if ((b.status === 'Cancelled' || b.status === 'Rejected' || b.status === 'Expired') && b.date < vm.todayDate) {
              vm.archivedBookings.unshift(b);
              archivedCount++;
            } else {
              activeBookings.push(b);
            }
          });
          if (archivedCount > 0) {
            vm.bookings = activeBookings;
            DBService.saveBookings(vm.bookings);
            DBService.saveArchive(vm.archivedBookings);
          }
          logLine('Archived ' + archivedCount + ' past inactive records to archive store.');
          return archivedCount + ' record(s) archived.';

        case 'cache':
          logLine('Flushed Service Portal widget DOM cache & re-indexed search tags.');
          return 'portal cache refreshed.';

        default:
          return 'completed.';
      }
    }

    vm.toggleAutoCron = function () {
      vm.autoCronEnabled = !vm.autoCronEnabled;
      if (vm.autoCronEnabled) {
        showToast('info', 'Auto Scheduler Active', 'Background scheduled jobs will run automatically every 15s.');
        logLine('Auto Scheduler cron enabled (15s interval).');
        cronTimer = $interval(function () {
          var randomJob = vm.scheduledJobs[Math.floor(Math.random() * vm.scheduledJobs.length)];
          vm.runJob(randomJob);
        }, 15000);
      } else {
        if (cronTimer) { $interval.cancel(cronTimer); cronTimer = null; }
        showToast('warning', 'Auto Scheduler Paused', 'Background cron timer paused.');
        logLine('Auto Scheduler cron paused.');
      }
    };

    /* ============================================================
       FLOW DESIGNER SIMULATION ENGINE
       ============================================================ */
    vm.runFlowSimulation = function () {
      if (!vm.flowSelectedBooking || vm.flowSimulating) return;
      var b = vm.flowSelectedBooking;
      vm.flowSimulating = true;
      showToast('info', 'Flow Simulation Started', 'Simulating approval workflow for ' + b.bookingId + '...');
      logLine('Started Flow Designer simulation for booking ' + b.bookingId + '...');

      b.flowStage = 'submitted';
      DBService.saveBookings(vm.bookings);

      $timeout(function () {
        b.flowStage = 'conflict';
        logLine('Flow Step 2 [Conflict Check]: Passed 0 overlapping slots.');
        DBService.saveBookings(vm.bookings);
      }, 1000);

      $timeout(function () {
        b.flowStage = 'approval';
        b.status = 'Approved';
        logLine('Flow Step 3 [Manager Approval]: Approved by Administrator.');
        DBService.saveBookings(vm.bookings);
      }, 2000);

      $timeout(function () {
        b.flowStage = 'payment';
        logLine('Flow Step 4 [Payment Verification]: Payment ledger entry generated.');
        DBService.saveBookings(vm.bookings);
      }, 3000);

      $timeout(function () {
        b.flowStage = 'confirmation';
        b.status = 'Confirmed';
        logLine('Flow Step 5 [Confirmation Issued]: Digital QR Pass generated.');
        DBService.saveBookings(vm.bookings);
      }, 4000);

      $timeout(function () {
        b.flowStage = 'sms';
        logLine('Flow Step 6 [Dispatch Alerts]: Notification dispatches completed.');
        DBService.saveBookings(vm.bookings);
        vm.flowSimulating = false;
        showToast('success', 'Flow Simulation Completed', b.bookingId + ' flow simulation completed!');
      }, 5000);
    };

    vm.flowStepClass = function (step) {
      if (!vm.flowSelectedBooking) return {};
      var booking = vm.flowSelectedBooking;
      var order = ['submitted', 'conflict', 'approval', 'payment', 'confirmation', 'sms'];
      var currentIndex = order.indexOf(booking.flowStage || 'submitted');
      var stepIndex = order.indexOf(step.key);

      if (booking.status === 'Rejected' || booking.status === 'Expired') {
        return stepIndex <= 1 ? { done: stepIndex < 1, rejected: stepIndex === 1 } : {};
      }
      if (booking.status === 'Confirmed' && (booking.flowStage === 'sms' || booking.flowStage === 'confirmation')) {
        return { done: true };
      }
      if (booking.status === 'Cancelled') {
        return stepIndex <= currentIndex ? { done: true } : {};
      }
      if (stepIndex < currentIndex) return { done: true };
      if (stepIndex === currentIndex) return { active: true };
      return {};
    };

    /* ============================================================
       KNOWLEDGE BASE
       ============================================================ */
    vm.openKbArticle = function (article) {
      vm.selectedKbArticle = article;
    };
    vm.closeKbArticle = function () {
      vm.selectedKbArticle = null;
    };

    /* ============================================================
       BOOT
       ============================================================ */
    init();
    vm.resetCourtForm();
  }]);

})();