class UserProfile extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }); // Defines the shadow root
    
    const wrapper = document.createElement('div');
    wrapper.setAttribute('class', 'profile-wrapper');
    wrapper.innerHTML = `
      <style>
        .profile-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          color: white;
          padding: 0.2rem;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.05);
          transition: background 0.3s;
          font-family: 'Inter', sans-serif;
        }
        .profile-wrapper:hover {
          background: rgba(255, 255, 255, 0.15);
        }
        .avatar {
          width: 35px;
          height: 35px;
          border-radius: 50%;
          background: #10B981;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 0.9rem;
        }
        .menu {
          display: none;
          position: absolute;
          top: 120%;
          right: 0;
          background: #1E293B;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px;
          padding: 0.5rem 0;
          min-width: 150px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.5);
          z-index: 1001;
        }
        .profile-wrapper.open .menu {
          display: block;
        }
        .menu-item {
          padding: 0.5rem 1rem;
          display: block;
          color: white;
          text-decoration: none;
          font-size: 0.9rem;
        }
        .menu-item:hover {
          background: rgba(255,255,255,0.1);
          color: #10B981;
        }
      </style>
      <div class="avatar" id="shadow-avatar">QA</div>
      <div class="menu" id="shadow-menu">
        <a href="/profile" class="menu-item" id="shadow-item-profile">My Profile</a>
        <a href="/settings" class="menu-item" id="shadow-item-settings">Settings</a>
        <a href="#" class="menu-item" id="shadow-item-logout">Logout</a>
      </div>
    `;
    
    wrapper.addEventListener('click', (e) => {
      // Toggle menu open/close
      const isOpen = wrapper.classList.contains('open');
      if (isOpen) {
        wrapper.classList.remove('open');
      } else {
        wrapper.classList.add('open');
      }
    });

    this.shadowRoot.append(wrapper);
  }
}

// Register the custom element if it hasn't been defined yet
if (!customElements.get('user-profile-icon')) {
  customElements.define('user-profile-icon', UserProfile);
}
