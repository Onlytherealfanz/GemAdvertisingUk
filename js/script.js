document.addEventListener('DOMContentLoaded', function() {
  // 1. ELIZA CHATBOT IMPLEMENTATION - The Heart of Our No-Phone Business Model
  class ElizaChatbot {
    constructor() {
      this.container = null;
      this.isOpen = false;
      this.messages = [];
      this.currentStep = 'greeting';
      this.businessData = {
        name: '',
        website: '',
        industry: '',
        goals: [],
        budget: '',
        timeframe: ''
      };
      
      this.init();
      this.setupEventListeners();
    }
    
    init() {
      // Create chatbot structure
      this.container = document.createElement('div');
      this.container.className = 'eliza-chatbot';
      this.container.innerHTML = `
        <div class="bot-header">
          <div class="bot-avatar">
            <img src="images/eliza-avatar.jpg" alt="Eliza">
            <span class="bot-status"></span>
          </div>
          <div class="bot-info">
            <h3>Eliza, Marketing Strategist</h3>
            <p>Always here to help you grow your business</p>
          </div>
          <button class="bot-minimize">−</button>
        </div>
        <div class="bot-conversation"></div>
        <div class="quick-replies"></div>
        <div class="bot-input-area">
          <div class="bot-input">
            <input type="text" placeholder="Type your message..." autocomplete="off">
            <button class="send-btn">➤</button>
          </div>
        </div>
      `;
      
      document.body.appendChild(this.container);
      
      // Create FAB button for mobile
      this.fab = document.createElement('div');
      this.fab.className = 'eliza-fab';
      this.fab.innerHTML = `
        <img src="images/eliza-avatar.jpg" alt="Eliza">
        <span class="fab-status"></span>
      `;
      document.body.appendChild(this.fab);
      
      // Set initial state
      this.setStatus('online');
      this.addMessage('bot', 'Hi there! 👋 I\'m Eliza, your marketing psychology specialist. I\'m here to help you get more customers without breaking the bank.<br><br>Before we begin, could you share your business name?', 'greeting');
      this.showQuickReplies(['My business is...', 'I need help with...']);
      
      // Initialize minimized state
      this.minimize();
    }
    
    setupEventListeners() {
      // Minimize/maximize chatbot
      document.querySelector('.bot-minimize').addEventListener('click', () => {
        this.toggle();
      });
      
      // FAB button interaction
      this.fab.addEventListener('click', () => {
        this.maximize();
      });
      
      // Send message on button click
      document.querySelector('.send-btn').addEventListener('click', () => {
        this.handleUserInput();
      });
      
      // Send message on Enter key
      document.querySelector('.bot-input input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          this.handleUserInput();
        }
      });
    }
    
    toggle() {
      if (this.isOpen) {
        this.minimize();
      } else {
        this.maximize();
      }
    }
    
    minimize() {
      this.container.classList.add('minimized');
      this.isOpen = false;
      this.fab.style.display = 'flex';
    }
    
    maximize() {
      this.container.classList.remove('minimized');
      this.isOpen = true;
      this.fab.style.display = 'none';
      document.querySelector('.bot-input input').focus();
    }
    
    setStatus(status) {
      const statusElement = document.querySelector('.bot-status');
      const fabStatus = document.querySelector('.fab-status');
      
      if (status === 'online') {
        statusElement.classList.remove('offline');
        fabStatus.classList.remove('offline');
      } else {
        statusElement.classList.add('offline');
        fabStatus.classList.add('offline');
      }
    }
    
    addMessage(sender, content, step = null) {
      const conversation = document.querySelector('.bot-conversation');
      const messageDiv = document.createElement('div');
      messageDiv.className = `message ${sender}`;
      
      if (sender === 'bot') {
        messageDiv.innerHTML = `
          <div class="avatar">
            <img src="images/eliza-avatar.jpg" alt="Eliza">
          </div>
          <div class="message-content">
            <p>${content}</p>
            <div class="response-time">Just now</div>
          </div>
        `;
        
        if (step) this.currentStep = step;
      } else {
        messageDiv.innerHTML = `
          <div class="message-content">
            <p>${content}</p>
          </div>
        `;
      }
      
      conversation.appendChild(messageDiv);
      conversation.scrollTop = conversation.scrollHeight;
    }
    
    showQuickReplies(options) {
      const quickReplies = document.querySelector('.quick-replies');
      quickReplies.innerHTML = '';
      
      options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.addEventListener('click', () => {
          this.handleQuickReply(option);
        });
        quickReplies.appendChild(button);
      });
    }
    
    handleUserInput() {
      const input = document.querySelector('.bot-input input');
      const message = input.value.trim();
      
      if (message) {
        this.addMessage('user', message);
        input.value = '';
        
        // Simulate typing
        setTimeout(() => {
          this.processUserMessage(message);
        }, 800);
      }
    }
    
    handleQuickReply(option) {
      this.addMessage('user', option);
      
      // Simulate typing
      setTimeout(() => {
        this.processUserMessage(option);
      }, 800);
    }
    
    processUserMessage(message) {
      switch (this.currentStep) {
        case 'greeting':
          this.businessData.name = message.replace('My business is ', '').replace('I need help with ', '');
          this.addMessage('bot', `Thanks, ${this.businessData.name}! 😊 What type of business are you running? (e.g., restaurant, retail, service)`, 'business-type');
          this.showQuickReplies(['Restaurant', 'Retail Store', 'Service Business', 'Other']);
          break;
          
        case 'business-type':
          this.businessData.industry = message;
          this.addMessage('bot', `Great! What's the main goal you want to achieve with marketing?`, 'business-goal');
          this.showQuickReplies([
            'Get more customers',
            'Increase sales from existing customers',
            'Stand out from competitors',
            'Build a loyal customer base'
          ]);
          break;
          
        case 'business-goal':
          this.businessData.goals = [message];
          this.addMessage('bot', `How much are you comfortable investing in marketing each month?`, 'budget');
          this.showQuickReplies([
            'Under £200',
            '£200-£500',
            '£500-£1000',
            'Over £1000'
          ]);
          break;
          
        case 'budget':
          this.businessData.budget = message;
          this.addMessage('bot', `When would you like to see results?`, 'timeframe');
          this.showQuickReplies([
            'Immediately',
            'Within 30 days',
            'Within 90 days',
            'Long-term growth'
          ]);
          break;
          
        case 'timeframe':
          this.businessData.timeframe = message;
          this.generateResults();
          break;
          
        default:
          this.addMessage('bot', `I'm here to help with your marketing strategy. Let's start with some basic information about your business!`, 'greeting');
          this.showQuickReplies(['My business is...', 'I need help with...']);
      }
    }
    
    generateResults() {
      // Calculate appropriate package based on responses
      let packageType = 'starter';
      let price = 297;
      let features = [];
      
      if (this.businessData.budget.includes('Over £1000')) {
        packageType = 'premium';
        price = 997;
        features = [
          'Complete Marketing System Setup',
          'Custom Ad Campaigns (Facebook/Instagram)',
          'Weekly Performance Reports',
          'Dedicated Account Manager',
          'Unlimited Strategy Sessions'
        ];
      } else if (this.businessData.budget.includes('£500')) {
        packageType = 'growth';
        price = 597;
        features = [
          'Marketing Strategy Blueprint',
          '3 Custom Ad Templates',
          'Bi-Weekly Check-ins',
          'Monthly Performance Report'
        ];
      } else {
        features = [
          'Brand Positioning Analysis',
          'Customer Psychology Guide',
          '30-Day Action Plan',
          'Email Template Library'
        ];
      }
      
      // Show results
      const resultsHTML = `
        <div class="results-dashboard">
          <span class="dashboard-icon">📊</span>
          <span class="dashboard-text">Your Custom Marketing Plan</span>
        </div>
        
        <p>Based on your business <strong>${this.businessData.name}</strong> in the <strong>${this.businessData.industry}</strong> industry, I've created a custom plan to help you <strong>${this.businessData.goals[0]}</strong>.</p>
        
        <p>With your budget of <strong>${this.businessData.budget}</strong> and timeline of <strong>${this.businessData.timeframe}</strong>, the <strong>${packageType.charAt(0).toUpperCase() + packageType.slice(1)} Package</strong> is perfect for you.</p>
        
        <h3>What You'll Get:</h3>
        <ul>
          ${features.map(feature => `<li>✅ ${feature}</li>`).join('')}
        </ul>
        
        <div class="package-pricing">
          <div class="price-original">${price * 2} GBP</div>
          <div class="price-current">${price} GBP</div>
          <p class="price-note">One-time payment • 90-Day Results Guarantee</p>
          <button class="cta-qualifier" id="proceed-to-payment">Get My Custom Strategy Now →</button>
        </div>
      `;
      
      this.addMessage('bot', resultsHTML, 'results');
      this.showQuickReplies([]);
      
      // Add event listener for payment button
      document.getElementById('proceed-to-payment').addEventListener('click', () => {
        this.showPaymentForm();
      });
    }
    
    showPaymentForm() {
      const paymentHTML = `
        <div class="results-dashboard">
          <span class="dashboard-icon">💳</span>
          <span class="dashboard-text">Secure Payment</span>
        </div>
        
        <p>Almost there! Just need a few details to get your marketing strategy started:</p>
        
        <div class="form-group">
          <label for="payment-name">Full Name</label>
          <input type="text" id="payment-name" placeholder="John Doe" value="${this.businessData.name}">
        </div>
        
        <div class="form-group">
          <label for="payment-email">Business Email</label>
          <input type="email" id="payment-email" placeholder="you@business.com">
        </div>
        
        <div class="form-group">
          <label for="payment-website">Website URL</label>
          <input type="text" id="payment-website" placeholder="https://yourbusiness.com">
        </div>
        
        <div class="form-group">
          <label for="payment-card">Card Number</label>
          <input type="text" id="payment-card" placeholder="4242 4242 4242 4242" maxlength="19">
        </div>
        
        <div class="form-row" style="display: flex; gap: 10px;">
          <div class="form-group" style="flex: 1;">
            <label for="payment-expiry">Expiry</label>
            <input type="text" id="payment-expiry" placeholder="MM/YY" maxlength="5">
          </div>
          <div class="form-group" style="flex: 1;">
            <label for="payment-cvv">CVV</label>
            <input type="text" id="payment-cvv" placeholder="123" maxlength="4">
          </div>
        </div>
        
        <button class="submit-button" id="process-payment">
          <span class="button-text">Complete Payment - £297</span>
          <span class="button-loading">Processing...</span>
        </button>
        
        <p class="form-note" style="margin-top: 15px; font-size: 0.85rem;">
          <small>🔒 Secure checkout • 90-day money-back guarantee • No setup fees</small>
        </p>
      `;
      
      this.addMessage('bot', paymentHTML, 'payment');
      this.showQuickReplies([]);
      
      // Format card number as user types
      document.getElementById('payment-card').addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
        e.target.value = value;
      });
      
      // Format expiry date
      document.getElementById('payment-expiry').addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 2) {
          value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        e.target.value = value;
      });
      
      // Process payment
      document.getElementById('process-payment').addEventListener('click', () => {
        const submitButton = document.getElementById('process-payment');
        submitButton.classList.add('loading');
        
        // Simulate payment processing
        setTimeout(() => {
          submitButton.querySelector('.button-text').textContent = 'Payment Successful!';
          
          // Show success message
          const successHTML = `
            <div class="results-dashboard" style="background: rgba(16, 185, 129, 0.05); border-left-color: #10b981;">
              <span class="dashboard-icon" style="color: #10b981;">✓</span>
              <span class="dashboard-text" style="color: #10b981;">Payment Complete!</span>
            </div>
            
            <p>Thank you for your payment! 🎉</p>
            <p>Your custom marketing strategy for <strong>${this.businessData.name}</strong> is being prepared.</p>
            
            <h3>What Happens Next:</h3>
            <ul>
              <li>✅ Strategy document delivered in 24 hours</li>
              <li>✅ Email with login to your client dashboard</li>
              <li>✅ Access to all templates and resources</li>
            </ul>
            
            <p>You'll receive a confirmation email at the address you provided. In the meantime, feel free to ask me any questions!</p>
            
            <button class="cta-qualifier" id="ask-more-questions">Ask Eliza a Question</button>
          `;
          
          this.addMessage('bot', successHTML, 'confirmation');
          
          // Add event listener for follow-up questions
          document.getElementById('ask-more-questions').addEventListener('click', () => {
            this.addMessage('bot', 'How can I help you today?', 'greeting');
            this.showQuickReplies(['My business is...', 'I need help with...']);
          });
        }, 2000);
      });
    }
  }

  // Initialize Eliza chatbot
  window.eliza = new ElizaChatbot();
  
  // 2. PSYCHOLOGICAL QUALIFIER WIDGET - Replaces Strategy Calls
  const qualifierWidget = document.querySelector('.psych-qualifier');
  if (qualifierWidget) {
    let currentQuestion = 1;
    let answers = {};
    
    // Handle question navigation
    qualifierWidget.querySelectorAll('.question button').forEach(button => {
      button.addEventListener('click', function() {
        const question = this.closest('.question');
        const questionNum = parseInt(question.dataset.question);
        const value = this.dataset.value;
        
        // Store answer
        answers[`q${questionNum}`] = value;
        
        // Hide current question
        question.classList.remove('active');
        
        // Show next question or results
        if (questionNum < 3) {
          document.querySelector(`.question[data-question="${questionNum + 1}"]`).classList.add('active');
        } else {
          showResults();
        }
      });
    });
    
    function showResults() {
      // Determine package based on answers
      let packageName = 'Starter';
      let packageDesc = 'Perfect for businesses just getting started with marketing psychology.';
      let price = '297';
      let features = [
        '✅ Custom Memory Hook Analysis',
        '✅ 3 Psychological Trigger Implementation Guides',
        '✅ Brand Voice Transformation Framework',
        '✅ 90-Day Implementation Calendar'
      ];
      
      if (answers.q2 === '3' && answers.q3 === 'conversions') {
        packageName = 'Growth';
        packageDesc = 'The ideal package for businesses ready to scale with psychological marketing.';
        price = '597';
        features = [
          '✅ Complete Marketing System Setup',
          '✅ Custom Ad Campaigns (Facebook/Instagram)',
          '✅ Weekly Performance Reports',
          '✅ Dedicated Account Manager'
        ];
      } else if (answers.q2 === '10' && answers.q3 === 'premium') {
        packageName = 'Premium';
        packageDesc = 'For businesses ready to dominate their market with advanced psychological marketing.';
        price = '997';
        features = [
          '✅ Complete Marketing System Setup',
          '✅ Custom Ad Campaigns (Facebook/Instagram)',
          '✅ Weekly Performance Reports',
          '✅ Dedicated Account Manager',
          '✅ Unlimited Strategy Sessions'
        ];
      }
      
      // Update results
      qualifierWidget.querySelector('.package-name').textContent = packageName + ' Package';
      qualifierWidget.querySelector('.package-desc').textContent = packageDesc;
      
      // Update features
      const featuresList = qualifierWidget.querySelector('.package-features ul');
      featuresList.innerHTML = features.map(feature => `<li>${feature}</li>`).join('');
      
      // Update pricing
      qualifierWidget.querySelector('.price-current').textContent = `£${price}`;
      
      // Show results
      qualifierWidget.querySelector('.qualifier-questions').classList.add('hidden');
      qualifierWidget.querySelector('.qualifier-results').classList.remove('hidden');
      
      // Track conversion
      console.log('Qualifier completed:', answers);
    }
  }

  // 3. HEADER ELIZA TRIGGER
  const elizaTrigger = document.getElementById('eliza-trigger');
  if (elizaTrigger) {
    elizaTrigger.addEventListener('click', function(e) {
      e.preventDefault();
      window.eliza.maximize();
    });
  }

  // 4. FLOATING LABELS FIX - Critical for payment forms
  const formGroups = document.querySelectorAll('.contact-form .form-group, .eliza-chatbot .form-group');
  
  formGroups.forEach(group => {
    const input = group.querySelector('input, textarea, select');
    const label = group.querySelector('label');
    
    // Check if input has content on load (for browser autofill)
    if (input && label && input.value.trim() !== '') {
      label.classList.add('active');
    }
    
    // Handle focus and input events to properly position labels
    if (input && label) {
      input.addEventListener('focus', () => {
        label.classList.add('active');
      });
      
      input.addEventListener('blur', () => {
        if (input.value.trim() === '') {
          label.classList.remove('active');
        }
      });
      
      input.addEventListener('input', () => {
        if (input.value.trim() !== '') {
          label.classList.add('active');
        } else {
          label.classList.remove('active');
        }
      });
    }
  });

  // 5. SMOOTH SCROLLING FOR ANCHOR LINKS
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        // Add visual feedback
        targetElement.classList.add('scrolled-to');
        setTimeout(() => {
          targetElement.classList.remove('scrolled-to');
        }, 1000);
        
        // Calculate proper scroll position accounting for fixed header
        const headerOffset = 100;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // 6. HEADER SCROLL EFFECT
  const header = document.querySelector('header');
  let lastScrollPosition = 0;
  
  window.addEventListener('scroll', () => {
    const currentScrollPos = window.pageYOffset;
    
    // Add scrolled class when user scrolls down
    if (currentScrollPos > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    lastScrollPosition = currentScrollPos;
  });

  // 7. ANIMATION ON SCROLL FOR KEY ELEMENTS
  if ('IntersectionObserver' in window) {
    const animatedElements = document.querySelectorAll(
      '.problem-item, .step, .testimonial, .pricing-card, .service-package, .info-item'
    );
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1;
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
      element.style.opacity = 0;
      element.style.transform = 'translateY(20px)';
      element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(element);
    });
  }

  // 8. TRUST BADGE ANIMATION
  const trustBadge = document.querySelector('.trust-badge');
  if (trustBadge) {
    // Randomize the count for social proof
    const businessesTransformed = 83 + Math.floor(Math.random() * 15);
    trustBadge.querySelector('.badge-text').textContent = `${businessesTransformed} local businesses transformed`;
    
    // Subtle animation to draw attention
    setInterval(() => {
      trustBadge.style.transform = 'scale(1.02)';
      setTimeout(() => {
        trustBadge.style.transform = 'scale(1)';
      }, 300);
    }, 8000);
  }

  console.log('MindHijack website scripts initialized successfully with Eliza chatbot and payment system');
});