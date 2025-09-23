// Contact Manager App - Frontend JavaScript
class ContactManager {
    constructor() {
        this.apiUrl = window.location.hostname === 'localhost' 
            ? 'http://localhost:5000/api' 
            : '/api';
        this.token = localStorage.getItem('token');
        this.currentUser = JSON.parse(localStorage.getItem('user') || '{}');
        this.contacts = [];
        this.isEditing = false;
        this.editingContactId = null;
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.checkAuthStatus();
    }

    bindEvents() {
        // Auth form events
        document.getElementById('loginForm').addEventListener('submit', this.handleLogin.bind(this));
        document.getElementById('registerForm').addEventListener('submit', this.handleRegister.bind(this));
        document.getElementById('authSwitchLink').addEventListener('click', this.toggleAuthForm.bind(this));
        
        // Dashboard events
        document.getElementById('logoutBtn').addEventListener('click', this.handleLogout.bind(this));
        document.getElementById('addContactBtn').addEventListener('click', this.showAddContactModal.bind(this));
        document.getElementById('refreshBtn').addEventListener('click', this.loadContacts.bind(this));
        document.getElementById('searchInput').addEventListener('input', this.handleSearch.bind(this));
        
        // Empty state events
        document.addEventListener('click', (e) => {
            if (e.target.closest('#emptyState .btn')) {
                this.showAddContactModal();
            }
        });
        
        // Modal events
        document.getElementById('contactForm').addEventListener('submit', this.handleContactSubmit.bind(this));
        document.getElementById('closeModal').addEventListener('click', this.hideContactModal.bind(this));
        document.getElementById('cancelBtn').addEventListener('click', this.hideContactModal.bind(this));
    }

    checkAuthStatus() {
        if (this.token && this.currentUser.username) {
            this.showDashboard();
        } else {
            this.showAuth();
        }
    }

    showAuth() {
        document.getElementById('authSection').style.display = 'flex';
        document.getElementById('dashboardSection').style.display = 'none';
        document.getElementById('logoutBtn').style.display = 'none';
    }

    showDashboard() {
        document.getElementById('authSection').style.display = 'none';
        document.getElementById('dashboardSection').style.display = 'block';
        document.getElementById('logoutBtn').style.display = 'block';
        
        // Update user info
        document.getElementById('userName').textContent = `Welcome, ${this.currentUser.username}!`;
        document.getElementById('userEmail').textContent = this.currentUser.email;
        
        this.loadContacts();
    }

    toggleAuthForm(e) {
        e.preventDefault();
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        const authTitle = document.getElementById('authTitle');
        const authSubtitle = document.getElementById('authSubtitle');
        const authSwitchText = document.getElementById('authSwitchText');
        const authSwitchLink = document.getElementById('authSwitchLink');

        if (loginForm.style.display !== 'none') {
            // Switch to register
            loginForm.style.display = 'none';
            registerForm.style.display = 'block';
            authTitle.textContent = 'Create Account';
            authSubtitle.textContent = 'Join us to manage your contacts';
            authSwitchText.innerHTML = 'Already have an account? <a href="#" id="authSwitchLink" class="text-primary text-decoration-none">Sign in</a>';
        } else {
            // Switch to login
            loginForm.style.display = 'block';
            registerForm.style.display = 'none';
            authTitle.textContent = 'Welcome Back';
            authSubtitle.textContent = 'Sign in to manage your contacts';
            authSwitchText.innerHTML = 'Don\'t have an account? <a href="#" id="authSwitchLink" class="text-primary text-decoration-none">Sign up</a>';
        }
        
        // Re-bind the switch link event
        document.getElementById('authSwitchLink').addEventListener('click', this.toggleAuthForm.bind(this));
    }

    async handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        try {
            this.showLoading();
            const response = await this.apiCall('/users/login', 'POST', { email, password });
            
            this.token = response.accessToken;
            localStorage.setItem('token', this.token);
            
            // Get current user info
            const userResponse = await this.apiCall('/users/current', 'GET');
            this.currentUser = userResponse;
            localStorage.setItem('user', JSON.stringify(userResponse));
            
            this.showToast('Login successful!', 'success');
            this.showDashboard();
        } catch (error) {
            this.showToast(error.message || 'Login failed', 'error');
        } finally {
            this.hideLoading();
        }
    }

    async handleRegister(e) {
        e.preventDefault();
        const username = document.getElementById('registerUsername').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;

        try {
            this.showLoading();
            await this.apiCall('/users/register', 'POST', { username, email, password });
            
            this.showToast('Registration successful! Please login.', 'success');
            this.toggleAuthForm(e);
            
            // Pre-fill login form
            document.getElementById('loginEmail').value = email;
        } catch (error) {
            this.showToast(error.message || 'Registration failed', 'error');
        } finally {
            this.hideLoading();
        }
    }

    handleLogout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        this.token = null;
        this.currentUser = {};
        this.contacts = [];
        this.showAuth();
        this.showToast('Logged out successfully', 'info');
    }

    async loadContacts() {
        try {
            this.showLoading();
            const contacts = await this.apiCall('/contacts', 'GET');
            this.contacts = contacts;
            this.renderContacts(contacts);
            document.getElementById('contactCount').textContent = contacts.length;
        } catch (error) {
            this.showToast(error.message || 'Failed to load contacts', 'error');
        } finally {
            this.hideLoading();
        }
    }

    renderContacts(contacts) {
        const container = document.getElementById('contactsContainer');
        const emptyState = document.getElementById('emptyState');
        
        if (contacts.length === 0) {
            container.innerHTML = '';
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';
        container.innerHTML = contacts.map(contact => `
            <div class="contact-card">
                <div class="contact-avatar">
                    ${this.getInitials(contact.name)}
                </div>
                <div class="contact-info">
                    <h6 class="contact-name">${contact.name}</h6>
                    <div class="contact-details">
                        <div class="contact-detail">
                            <i class="fas fa-envelope"></i>
                            <span>${contact.email}</span>
                        </div>
                        <div class="contact-detail">
                            <i class="fas fa-phone"></i>
                            <span>${contact.phone}</span>
                        </div>
                    </div>
                </div>
                <div class="contact-actions">
                    <button class="btn btn-sm btn-outline-primary" onclick="contactManager.editContact('${contact._id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger" onclick="contactManager.deleteContact('${contact._id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    getInitials(name) {
        return name.split(' ')
            .map(word => word.charAt(0).toUpperCase())
            .slice(0, 2)
            .join('');
    }

    handleSearch(e) {
        const searchTerm = e.target.value.toLowerCase();
        const filteredContacts = this.contacts.filter(contact => 
            contact.name.toLowerCase().includes(searchTerm) ||
            contact.email.toLowerCase().includes(searchTerm) ||
            contact.phone.includes(searchTerm)
        );
        this.renderContacts(filteredContacts);
    }

    showAddContactModal() {
        this.isEditing = false;
        this.editingContactId = null;
        document.getElementById('modalTitle').textContent = 'Add Contact';
        document.getElementById('saveContactBtn').innerHTML = '<i class="fas fa-save me-1"></i> Save Contact';
        
        // Clear form
        document.getElementById('contactForm').reset();
        
        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('contactModal'));
        modal.show();
    }

    editContact(contactId) {
        const contact = this.contacts.find(c => c._id === contactId);
        if (!contact) return;

        this.isEditing = true;
        this.editingContactId = contactId;
        document.getElementById('modalTitle').textContent = 'Edit Contact';
        document.getElementById('saveContactBtn').innerHTML = '<i class="fas fa-save me-1"></i> Update Contact';
        
        // Fill form
        document.getElementById('contactName').value = contact.name;
        document.getElementById('contactEmail').value = contact.email;
        document.getElementById('contactPhone').value = contact.phone;
        
        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('contactModal'));
        modal.show();
    }

    async handleContactSubmit(e) {
        e.preventDefault();
        
        const contactData = {
            name: document.getElementById('contactName').value.trim(),
            email: document.getElementById('contactEmail').value.trim(),
            phone: document.getElementById('contactPhone').value.trim()
        };

        try {
            this.showLoading();
            
            if (this.isEditing) {
                await this.apiCall(`/contacts/${this.editingContactId}`, 'PUT', contactData);
                this.showToast('Contact updated successfully!', 'success');
            } else {
                await this.apiCall('/contacts', 'POST', contactData);
                this.showToast('Contact added successfully!', 'success');
            }
            
            this.hideContactModal();
            this.loadContacts();
        } catch (error) {
            this.showToast(error.message || 'Failed to save contact', 'error');
        } finally {
            this.hideLoading();
        }
    }

    async deleteContact(contactId) {
        const contact = this.contacts.find(c => c._id === contactId);
        if (!contact) return;

        if (confirm(`Are you sure you want to delete ${contact.name}?`)) {
            try {
                this.showLoading();
                await this.apiCall(`/contacts/${contactId}`, 'DELETE');
                this.showToast('Contact deleted successfully!', 'success');
                this.loadContacts();
            } catch (error) {
                this.showToast(error.message || 'Failed to delete contact', 'error');
            } finally {
                this.hideLoading();
            }
        }
    }

    hideContactModal() {
        const modal = bootstrap.Modal.getInstance(document.getElementById('contactModal'));
        if (modal) {
            modal.hide();
        }
        document.getElementById('contactForm').reset();
    }

    async apiCall(endpoint, method = 'GET', data = null) {
        const url = `${this.apiUrl}${endpoint}`;
        const headers = {
            'Content-Type': 'application/json',
        };

        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }

        const config = {
            method,
            headers,
        };

        if (data && method !== 'GET') {
            config.body = JSON.stringify(data);
        }

        const response = await fetch(url, config);
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || `HTTP ${response.status}`);
        }

        return result;
    }

    showLoading() {
        document.getElementById('loadingSpinner').style.display = 'block';
    }

    hideLoading() {
        document.getElementById('loadingSpinner').style.display = 'none';
    }

    showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toastContainer');
        const toastId = 'toast-' + Date.now();
        
        const toastHtml = `
            <div id="${toastId}" class="toast toast-${type} show" role="alert">
                <div class="toast-body d-flex align-items-center">
                    <i class="fas fa-${this.getToastIcon(type)} me-2"></i>
                    ${message}
                    <button type="button" class="btn-close btn-close-white ms-auto" data-bs-dismiss="toast"></button>
                </div>
            </div>
        `;
        
        toastContainer.insertAdjacentHTML('beforeend', toastHtml);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            const toastElement = document.getElementById(toastId);
            if (toastElement) {
                const toast = bootstrap.Toast.getInstance(toastElement);
                if (toast) {
                    toast.hide();
                } else {
                    toastElement.remove();
                }
            }
        }, 5000);
    }

    getToastIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.contactManager = new ContactManager();
});