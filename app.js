// Comprehensive MediCare Pro Application
class MediCareProApp {
    constructor() {
        this.userProfile = null;
        this.selectedSymptoms = [];
        this.recentItems = [];
        this.favorites = [];
        this.medicineData = {};
        this.symptomMappings = {};
        this.categories = {};
        this.quickSearchActions = [];
        
        // Initialize immediately and ensure loading is hidden
        this.hideLoading();
        this.loadData();
        this.init();
    }

    loadData() {
        // Comprehensive Medicine Database
        this.medicineData = {
            "acetaminophen": {
                "generic_name": "Acetaminophen",
                "brand_names": ["Tylenol", "Panadol", "Excedrin (combination)"],
                "category": "Analgesic/Antipyretic",
                "indications": ["Pain relief (mild to moderate)", "Fever reduction", "Headache", "Muscle aches", "Arthritis pain", "Toothache"],
                "purpose": "Analgesic and antipyretic - reduces pain and fever by inhibiting prostaglandin synthesis in the brain",
                "precautions": ["Do not exceed 4000mg in 24 hours", "Avoid if allergic to acetaminophen", "Use caution with liver disease", "Limit alcohol consumption while taking", "Not suitable for children under 2 months without medical advice"],
                "age_restrictions": {"min_age_months": 2, "pediatric_dosing": "10-15mg/kg every 4-6 hours", "adult_dosing": "325-650mg every 4-6 hours, max 4000mg/day"},
                "gender_considerations": ["Safe during pregnancy (Category B)", "Safe while breastfeeding"],
                "common_side_effects": ["Rare at therapeutic doses", "Nausea (uncommon)", "Skin rash (rare)"],
                "serious_warnings": ["Liver damage with overdose", "Severe skin reactions (rare)"]
            },
            "ibuprofen": {
                "generic_name": "Ibuprofen",
                "brand_names": ["Advil", "Motrin", "Nuprin"],
                "category": "NSAID",
                "indications": ["Pain relief (mild to moderate)", "Inflammation reduction", "Fever reduction", "Headache", "Menstrual cramps", "Back pain", "Arthritis", "Muscle strains"],
                "purpose": "NSAID - reduces pain, inflammation, and fever by inhibiting COX enzymes",
                "precautions": ["Take with food to reduce stomach upset", "Avoid if allergic to NSAIDs or aspirin", "Use caution with kidney disease", "Use caution with heart disease", "Not for children under 6 months", "Avoid in third trimester of pregnancy"],
                "age_restrictions": {"min_age_months": 6, "pediatric_dosing": "5-10mg/kg every 6-8 hours", "adult_dosing": "200-400mg every 4-6 hours, max 1200mg/day OTC"},
                "gender_considerations": ["Avoid in third trimester of pregnancy", "Use caution while breastfeeding"],
                "common_side_effects": ["Stomach upset", "Nausea", "Dizziness", "Headache"],
                "serious_warnings": ["GI bleeding", "Kidney problems", "Heart attack/stroke risk", "Liver problems"]
            },
            "naproxen": {
                "generic_name": "Naproxen",
                "brand_names": ["Aleve", "Naprosyn"],
                "category": "NSAID",
                "indications": ["Pain relief", "Inflammation", "Fever", "Arthritis", "Menstrual cramps", "Back pain", "Headache"],
                "purpose": "Long-acting NSAID that reduces pain, inflammation, and fever",
                "precautions": ["Take with food", "Avoid if allergic to NSAIDs", "Use caution with heart/kidney disease", "Not for children under 12"],
                "age_restrictions": {"min_age_months": 144, "pediatric_dosing": "Not recommended under 12", "adult_dosing": "220mg every 8-12 hours, max 660mg/day OTC"},
                "gender_considerations": ["Avoid in pregnancy", "Use caution while breastfeeding"],
                "common_side_effects": ["Stomach upset", "Heartburn", "Dizziness"],
                "serious_warnings": ["GI bleeding", "Cardiovascular risk", "Kidney problems"]
            },
            "aspirin": {
                "generic_name": "Aspirin",
                "brand_names": ["Bayer", "Bufferin", "Ecotrin"],
                "category": "NSAID/Antiplatelet",
                "indications": ["Pain relief", "Fever reduction", "Heart attack prevention", "Stroke prevention", "Inflammation"],
                "purpose": "NSAID with antiplatelet effects - reduces pain, fever, and prevents blood clots",
                "precautions": ["Take with food", "Avoid if allergic to salicylates", "Not for children under 16 (Reye's syndrome risk)", "Blood thinning effects"],
                "age_restrictions": {"min_age_months": 192, "pediatric_dosing": "Not recommended under 16", "adult_dosing": "325-650mg every 4 hours for pain, 81mg daily for heart protection"},
                "gender_considerations": ["Use caution in pregnancy", "Safe while breastfeeding"],
                "common_side_effects": ["Stomach irritation", "Heartburn", "Nausea"],
                "serious_warnings": ["GI bleeding", "Reye's syndrome in children", "Increased bleeding risk"]
            },
            "diphenhydramine": {
                "generic_name": "Diphenhydramine",
                "brand_names": ["Benadryl", "Sominex"],
                "category": "Antihistamine",
                "indications": ["Allergic reactions", "Hay fever", "Common cold symptoms", "Motion sickness", "Insomnia (short-term)", "Itching", "Hives"],
                "purpose": "Antihistamine - blocks histamine H1 receptors to reduce allergic symptoms and cause sedation",
                "precautions": ["May cause drowsiness", "Avoid alcohol", "Use caution when driving", "Not for children under 2 years", "Use caution in elderly (fall risk)", "Avoid with glaucoma, enlarged prostate"],
                "age_restrictions": {"min_age_months": 24, "pediatric_dosing": "5mg/kg/day divided every 6-8 hours", "adult_dosing": "25-50mg every 4-6 hours, max 300mg/day"},
                "gender_considerations": ["Generally safe in pregnancy (Category B)", "Use caution while breastfeeding"],
                "common_side_effects": ["Drowsiness", "Dry mouth", "Dizziness", "Nausea", "Constipation"],
                "serious_warnings": ["Severe sedation", "Respiratory depression (rare)", "Anticholinergic toxicity"]
            },
            "loratadine": {
                "generic_name": "Loratadine",
                "brand_names": ["Claritin", "Alavert"],
                "category": "Non-sedating Antihistamine",
                "indications": ["Seasonal allergies", "Year-round allergies", "Hay fever", "Runny nose", "Sneezing", "Itchy eyes", "Hives"],
                "purpose": "Non-sedating antihistamine - blocks histamine H1 receptors without crossing blood-brain barrier",
                "precautions": ["Generally well tolerated", "Use caution with liver disease", "Not for children under 2 years"],
                "age_restrictions": {"min_age_months": 24, "pediatric_dosing": "5mg once daily (2-5 years), 10mg once daily (6+ years)", "adult_dosing": "10mg once daily"},
                "gender_considerations": ["Generally safe in pregnancy (Category B)", "Safe while breastfeeding"],
                "common_side_effects": ["Headache", "Fatigue", "Dry mouth"],
                "serious_warnings": ["Rare allergic reactions"]
            },
            "cetirizine": {
                "generic_name": "Cetirizine",
                "brand_names": ["Zyrtec", "Reactine"],
                "category": "Non-sedating Antihistamine",
                "indications": ["Allergies", "Hay fever", "Hives", "Itching", "Runny nose", "Watery eyes"],
                "purpose": "Second-generation antihistamine with minimal sedation",
                "precautions": ["May cause mild drowsiness", "Adjust dose with kidney disease", "Not for infants under 6 months"],
                "age_restrictions": {"min_age_months": 6, "pediatric_dosing": "2.5mg once daily (6-23 months), 5mg once daily (2-5 years)", "adult_dosing": "10mg once daily"},
                "gender_considerations": ["Safe in pregnancy", "Safe while breastfeeding"],
                "common_side_effects": ["Drowsiness", "Dry mouth", "Fatigue"],
                "serious_warnings": ["Rare but serious allergic reactions"]
            },
            "fexofenadine": {
                "generic_name": "Fexofenadine",
                "brand_names": ["Allegra"],
                "category": "Non-sedating Antihistamine",
                "indications": ["Seasonal allergies", "Chronic hives", "Runny nose", "Sneezing", "Itchy eyes"],
                "purpose": "Third-generation antihistamine with no sedation",
                "precautions": ["Generally well tolerated", "Avoid with fruit juices (reduces absorption)", "Not for children under 2"],
                "age_restrictions": {"min_age_months": 24, "pediatric_dosing": "30mg twice daily (2-11 years)", "adult_dosing": "180mg once daily or 60mg twice daily"},
                "gender_considerations": ["Safe in pregnancy", "Safe while breastfeeding"],
                "common_side_effects": ["Headache", "Back pain", "Cough"],
                "serious_warnings": ["Minimal serious effects"]
            },
            "dextromethorphan": {
                "generic_name": "Dextromethorphan",
                "brand_names": ["Robitussin DM", "Delsym", "Mucinex DM"],
                "category": "Cough Suppressant",
                "indications": ["Dry cough", "Non-productive cough", "Cold-related cough"],
                "purpose": "Cough suppressant - acts on cough center in the brain to reduce cough reflex",
                "precautions": ["Not for productive cough with mucus", "Avoid with MAO inhibitors", "Not for children under 4 years", "High doses can cause hallucinations"],
                "age_restrictions": {"min_age_months": 48, "pediatric_dosing": "15mg every 4 hours (4-6 years), 30mg every 4 hours (6-12 years)", "adult_dosing": "15-30mg every 4 hours, max 120mg/day"},
                "gender_considerations": ["Generally safe in pregnancy", "Safe while breastfeeding"],
                "common_side_effects": ["Dizziness", "Nausea", "Drowsiness"],
                "serious_warnings": ["Serotonin syndrome with SSRIs", "Abuse potential at high doses"]
            },
            "guaifenesin": {
                "generic_name": "Guaifenesin",
                "brand_names": ["Mucinex", "Robitussin"],
                "category": "Expectorant",
                "indications": ["Productive cough", "Chest congestion", "Mucus buildup"],
                "purpose": "Expectorant - helps thin and loosen mucus in airways",
                "precautions": ["Drink plenty of fluids", "Not for persistent cough", "Generally safe"],
                "age_restrictions": {"min_age_months": 48, "pediatric_dosing": "100-200mg every 4 hours (4-12 years)", "adult_dosing": "200-400mg every 4 hours, max 2400mg/day"},
                "gender_considerations": ["Safe in pregnancy", "Safe while breastfeeding"],
                "common_side_effects": ["Nausea", "Dizziness", "Headache"],
                "serious_warnings": ["Generally safe medication"]
            },
            "pseudoephedrine": {
                "generic_name": "Pseudoephedrine",
                "brand_names": ["Sudafed", "Claritin-D"],
                "category": "Decongestant",
                "indications": ["Nasal congestion", "Sinus congestion", "Cold symptoms"],
                "purpose": "Decongestant - shrinks blood vessels in nasal passages",
                "precautions": ["May increase blood pressure", "Avoid with heart conditions", "Can cause insomnia", "ID required for purchase"],
                "age_restrictions": {"min_age_months": 48, "pediatric_dosing": "15mg every 6 hours (4-6 years)", "adult_dosing": "60mg every 4-6 hours, max 240mg/day"},
                "gender_considerations": ["Use caution in pregnancy", "Safe while breastfeeding"],
                "common_side_effects": ["Nervousness", "Insomnia", "Dizziness"],
                "serious_warnings": ["Hypertension", "Heart palpitations", "Stroke risk"]
            },
            "omeprazole": {
                "generic_name": "Omeprazole",
                "brand_names": ["Prilosec", "Zegerid"],
                "category": "Proton Pump Inhibitor",
                "indications": ["Heartburn", "Acid reflux", "GERD", "Stomach ulcers"],
                "purpose": "Reduces stomach acid production by blocking proton pumps",
                "precautions": ["Take before meals", "Long-term use may affect nutrient absorption", "Not for immediate relief"],
                "age_restrictions": {"min_age_months": 12, "pediatric_dosing": "Weight-based dosing", "adult_dosing": "20mg once daily, max 14 days without medical supervision"},
                "gender_considerations": ["Safe in pregnancy", "Safe while breastfeeding"],
                "common_side_effects": ["Headache", "Nausea", "Diarrhea"],
                "serious_warnings": ["Bone fracture risk with long-term use", "C. diff infection risk"]
            }
        };

        // Comprehensive Symptom Database
        this.symptomMappings = {
            "headache": { "primary_recommendations": ["acetaminophen", "ibuprofen", "naproxen"], "description": "For mild to moderate headaches", "considerations": "Consider underlying cause if persistent." },
            "back_pain": { "primary_recommendations": ["ibuprofen", "naproxen", "acetaminophen"], "description": "For acute back pain relief", "considerations": "NSAIDs preferred for inflammation." },
            "muscle_pain": { "primary_recommendations": ["ibuprofen", "naproxen", "acetaminophen"], "description": "For muscle aches and pain", "considerations": "Anti-inflammatory medications preferred." },
            "joint_pain": { "primary_recommendations": ["ibuprofen", "naproxen"], "description": "For arthritis and joint pain", "considerations": "NSAIDs help with both pain and inflammation." },
            "toothache": { "primary_recommendations": ["ibuprofen", "acetaminophen"], "description": "For temporary tooth pain relief", "considerations": "See dentist promptly." },
            "menstrual_cramps": { "primary_recommendations": ["ibuprofen", "naproxen"], "description": "For menstrual pain relief", "considerations": "NSAIDs are most effective." },
            "fever": { "primary_recommendations": ["acetaminophen", "ibuprofen"], "description": "To reduce elevated body temperature", "considerations": "Seek medical attention if fever exceeds 103°F." },
            "runny_nose": { "primary_recommendations": ["loratadine", "cetirizine", "fexofenadine"], "description": "For allergy-related nasal symptoms", "considerations": "Non-sedating antihistamines preferred." },
            "sneezing": { "primary_recommendations": ["loratadine", "cetirizine", "fexofenadine"], "description": "For allergy-related sneezing", "considerations": "Consider environmental allergen control." },
            "itchy_eyes": { "primary_recommendations": ["loratadine", "cetirizine", "fexofenadine"], "description": "For allergy-related eye symptoms", "considerations": "Avoid rubbing eyes." },
            "hives": { "primary_recommendations": ["diphenhydramine", "cetirizine", "loratadine"], "description": "For allergic skin reactions", "considerations": "Seek emergency care for severe reactions." },
            "allergic_reaction": { "primary_recommendations": ["diphenhydramine", "cetirizine"], "description": "For mild allergic reactions", "considerations": "Use diphenhydramine for acute reactions." },
            "seasonal_allergies": { "primary_recommendations": ["loratadine", "cetirizine", "fexofenadine"], "description": "For hay fever symptoms", "considerations": "Start treatment before allergy season." },
            "dry_cough": { "primary_recommendations": ["dextromethorphan"], "description": "For non-productive cough", "considerations": "Do not suppress productive cough." },
            "productive_cough": { "primary_recommendations": ["guaifenesin"], "description": "For cough with mucus", "considerations": "Drink plenty of fluids." },
            "chest_congestion": { "primary_recommendations": ["guaifenesin"], "description": "For mucus buildup in chest", "considerations": "Stay hydrated." },
            "nasal_congestion": { "primary_recommendations": ["pseudoephedrine"], "description": "For stuffy nose", "considerations": "Use caution with high blood pressure." },
            "cold_symptoms": { "primary_recommendations": ["acetaminophen", "pseudoephedrine", "dextromethorphan"], "description": "For general cold symptoms", "considerations": "Rest and fluids are important." },
            "heartburn": { "primary_recommendations": ["omeprazole"], "description": "For acid reflux and heartburn", "considerations": "Avoid trigger foods." },
            "nausea": { "primary_recommendations": ["diphenhydramine"], "description": "For feeling sick to stomach", "considerations": "Try small, frequent meals." },
            "insomnia": { "primary_recommendations": ["diphenhydramine"], "description": "For occasional sleeplessness", "considerations": "Not for long-term use." },
            "rash": { "primary_recommendations": ["diphenhydramine"], "description": "For skin irritation", "considerations": "See doctor if rash spreads." },
            "itching": { "primary_recommendations": ["diphenhydramine"], "description": "For general itching", "considerations": "Avoid scratching." },
            "cough": { "primary_recommendations": ["dextromethorphan", "guaifenesin"], "description": "For general cough symptoms", "considerations": "Use dextromethorphan for dry cough, guaifenesin for productive cough." },
            "sore_throat": { "primary_recommendations": ["acetaminophen", "ibuprofen"], "description": "For throat pain", "considerations": "Warm salt water gargles help." }
        };

        // Medicine Categories
        this.categories = {
            "Pain Relief": {
                "icon": "💊",
                "description": "Medicines for headaches, muscle pain, and general aches",
                "medicines": ["acetaminophen", "ibuprofen", "naproxen", "aspirin"],
                "count": 4
            },
            "Allergy Relief": {
                "icon": "🤧",
                "description": "Antihistamines for allergic reactions and hay fever",
                "medicines": ["diphenhydramine", "loratadine", "cetirizine", "fexofenadine"],
                "count": 4
            },
            "Cold & Cough": {
                "icon": "🤒",
                "description": "Treatments for cough, congestion, and cold symptoms",
                "medicines": ["dextromethorphan", "guaifenesin", "pseudoephedrine"],
                "count": 3
            },
            "Digestive Health": {
                "icon": "🍽️",
                "description": "Medicines for stomach, heartburn, and digestive issues",
                "medicines": ["omeprazole"],
                "count": 1
            }
        };
    }

    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setupApp();
            });
        } else {
            // DOM is already ready
            setTimeout(() => this.setupApp(), 100);
        }
    }

    setupApp() {
        try {
            // Ensure loading is hidden first
            this.hideLoading();
            
            this.setupEventListeners();
            this.setupTabNavigation();
            this.setupAutoComplete();
            this.updateDashboard();
            this.populateCategories();
            
            console.log('MediCare Pro initialized successfully');
        } catch (error) {
            console.error('Error initializing app:', error);
            this.hideLoading();
            this.showMessage('Application initialized with some issues', 'warning');
        }
    }

    hideLoading() {
        // Multiple approaches to ensure loading is hidden
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
            overlay.style.display = 'none';
            overlay.classList.add('hidden');
        }
        
        // Also try to find any loading elements and hide them
        const loadingElements = document.querySelectorAll('.loading-overlay, .loading-spinner');
        loadingElements.forEach(el => {
            el.style.display = 'none';
            el.classList.add('hidden');
        });
    }

    setupEventListeners() {
        // Profile form submission
        const profileForm = document.getElementById('profile-form');
        if (profileForm) {
            profileForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveProfile();
            });
        }

        // Birth date change for age calculation
        const birthdate = document.getElementById('birthdate');
        if (birthdate) {
            birthdate.addEventListener('change', () => {
                this.calculateAge();
            });
        }

        // Medicine search
        const searchBtn = document.getElementById('search-medicine-btn');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                this.searchMedicine();
            });
        }

        // Medicine search on enter
        const medicineSearch = document.getElementById('medicine-search');
        if (medicineSearch) {
            medicineSearch.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.searchMedicine();
                }
            });
        }

        // Symptom checker
        const checkSymptomsBtn = document.getElementById('check-symptoms-btn');
        if (checkSymptomsBtn) {
            checkSymptomsBtn.addEventListener('click', () => {
                this.checkSymptoms();
            });
        }

        // Header quick search
        const headerSearch = document.getElementById('header-search');
        if (headerSearch) {
            headerSearch.addEventListener('input', (e) => {
                this.quickSearch(e.target.value);
            });
        }
    }

    setupTabNavigation() {
        const tabButtons = document.querySelectorAll('.tab-btn');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetTab = button.dataset.tab;
                this.switchTab(targetTab);
            });
        });
    }

    switchTab(targetTab) {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');
        
        // Remove active class from all buttons and contents
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to target button and content
        const targetButton = document.querySelector(`[data-tab="${targetTab}"]`);
        const targetContent = document.getElementById(`${targetTab}-tab`);
        
        if (targetButton) targetButton.classList.add('active');
        if (targetContent) targetContent.classList.add('active');
    }

    setupAutoComplete() {
        const medicineSearch = document.getElementById('medicine-search');
        const symptomSearch = document.getElementById('symptom-search');

        // Medicine search autocomplete
        if (medicineSearch) {
            medicineSearch.addEventListener('input', (e) => {
                this.showMedicineSuggestions(e.target.value);
            });
        }

        // Symptom search autocomplete
        if (symptomSearch) {
            symptomSearch.addEventListener('input', (e) => {
                this.showSymptomSuggestions(e.target.value);
            });

            symptomSearch.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.addSymptom(e.target.value.toLowerCase().trim());
                    e.target.value = '';
                }
            });
        }

        // Close suggestions when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-section') && !e.target.closest('.symptom-input-section') && !e.target.closest('.quick-search')) {
                this.hideSuggestions();
            }
        });
    }

    hideSuggestions() {
        const suggestions = ['medicine-suggestions', 'symptom-suggestions', 'quick-search-results'];
        suggestions.forEach(id => {
            const element = document.getElementById(id);
            if (element) element.style.display = 'none';
        });
    }

    calculateAge() {
        const birthDate = document.getElementById('birthdate').value;
        const ageDisplay = document.getElementById('calculated-age');
        
        if (birthDate && ageDisplay) {
            const today = new Date();
            const birth = new Date(birthDate);
            const ageInYears = Math.floor((today - birth) / (365.25 * 24 * 60 * 60 * 1000));
            const ageInMonths = Math.floor((today - birth) / (30.44 * 24 * 60 * 60 * 1000));
            
            if (ageInYears < 1) {
                ageDisplay.textContent = `${ageInMonths} months old`;
            } else {
                ageDisplay.textContent = `${ageInYears} years old (${ageInMonths} months)`;
            }
        }
    }

    saveProfile() {
        const username = document.getElementById('username').value;
        const gender = document.getElementById('gender').value;
        const birthdate = document.getElementById('birthdate').value;
        const conditions = Array.from(document.querySelectorAll('input[name="conditions"]:checked'))
            .map(checkbox => checkbox.value);

        if (!username || !gender || !birthdate) {
            this.showMessage('Please fill in all required fields', 'error');
            return;
        }

        const today = new Date();
        const birth = new Date(birthdate);
        const ageInMonths = Math.floor((today - birth) / (30.44 * 24 * 60 * 60 * 1000));
        const ageInYears = Math.floor(ageInMonths / 12);

        this.userProfile = {
            username,
            gender,
            birthdate,
            ageInMonths,
            ageInYears,
            conditions: conditions || []
        };

        this.displayCurrentProfile();
        this.updateDashboard();
        this.showMessage('Profile saved successfully!', 'success');
    }

    displayCurrentProfile() {
        if (!this.userProfile) return;
        
        const profile = this.userProfile;
        const elements = {
            username: document.getElementById('profile-username'),
            gender: document.getElementById('profile-gender'),
            age: document.getElementById('profile-age'),
            birthdate: document.getElementById('profile-birthdate'),
            conditions: document.getElementById('profile-conditions')
        };

        if (elements.username) elements.username.textContent = profile.username;
        if (elements.gender) elements.gender.textContent = profile.gender.charAt(0).toUpperCase() + profile.gender.slice(1);
        if (elements.age) elements.age.textContent = profile.ageInYears < 1 ? `${profile.ageInMonths} months` : `${profile.ageInYears} years`;
        if (elements.birthdate) elements.birthdate.textContent = new Date(profile.birthdate).toLocaleDateString();
        if (elements.conditions) {
            elements.conditions.textContent = profile.conditions && profile.conditions.length > 0 ? 
                profile.conditions.map(c => c.replace('-', ' ').replace('_', ' ')).join(', ') : 'None specified';
        }
        
        const currentProfile = document.getElementById('current-profile');
        if (currentProfile) currentProfile.classList.remove('hidden');
    }

    updateDashboard() {
        const profileStatus = document.getElementById('profile-status');
        
        if (profileStatus) {
            if (this.userProfile) {
                profileStatus.innerHTML = `
                    <p class="profile-complete">✅ Profile complete! Personalized recommendations available.</p>
                    <div class="profile-summary">
                        <strong>${this.userProfile.username}</strong> • ${this.userProfile.gender} • ${this.userProfile.ageInYears} years old
                    </div>
                `;
            } else {
                profileStatus.innerHTML = `
                    <p class="profile-incomplete">⚠️ Profile not setup. <a href="#" onclick="app.switchTab('profile')">Complete your profile</a> for personalized recommendations.</p>
                `;
            }
        }

        this.updateRecentItems();
    }

    updateRecentItems() {
        const recentContainer = document.getElementById('recent-items');
        
        if (recentContainer) {
            if (this.recentItems.length === 0) {
                recentContainer.innerHTML = '<p class="no-recent">No recent items yet. Start searching to see your history here.</p>';
            } else {
                recentContainer.innerHTML = this.recentItems.slice(0, 5).map(item => `
                    <div class="recent-item">
                        <strong>${item.name}</strong> - ${item.type}
                        <small>${new Date(item.timestamp).toLocaleDateString()}</small>
                    </div>
                `).join('');
            }
        }
    }

    addToRecent(name, type) {
        const existing = this.recentItems.findIndex(item => item.name === name && item.type === type);
        if (existing > -1) {
            this.recentItems.splice(existing, 1);
        }
        
        this.recentItems.unshift({
            name,
            type,
            timestamp: Date.now()
        });
        
        this.recentItems = this.recentItems.slice(0, 10);
        this.updateRecentItems();
    }

    quickSearch(query) {
        const results = document.getElementById('quick-search-results');
        
        if (!results || !query.trim()) {
            if (results) results.style.display = 'none';
            return;
        }

        const matches = [];
        
        // Search medicines
        Object.entries(this.medicineData).forEach(([key, medicine]) => {
            if (medicine.generic_name.toLowerCase().includes(query.toLowerCase())) {
                matches.push({
                    name: medicine.generic_name,
                    type: 'Medicine',
                    key: key,
                    action: () => {
                        this.switchTab('medicine-search');
                        const medicineSearchInput = document.getElementById('medicine-search');
                        if (medicineSearchInput) medicineSearchInput.value = medicine.generic_name;
                        this.searchMedicine(key);
                    }
                });
            }
            
            // Also search brand names
            medicine.brand_names.forEach(brand => {
                if (brand.toLowerCase().includes(query.toLowerCase())) {
                    matches.push({
                        name: brand,
                        type: 'Brand Name',
                        key: key,
                        action: () => {
                            this.switchTab('medicine-search');
                            const medicineSearchInput = document.getElementById('medicine-search');
                            if (medicineSearchInput) medicineSearchInput.value = brand;
                            this.searchMedicine(key);
                        }
                    });
                }
            });
        });

        // Search symptoms
        Object.keys(this.symptomMappings).forEach(symptom => {
            if (symptom.toLowerCase().includes(query.toLowerCase())) {
                matches.push({
                    name: symptom.charAt(0).toUpperCase() + symptom.slice(1).replace('_', ' '),
                    type: 'Symptom',
                    key: symptom,
                    action: () => {
                        this.switchTab('symptom-checker');
                        this.addSymptom(symptom);
                    }
                });
            }
        });

        if (matches.length > 0) {
            results.innerHTML = matches.slice(0, 6).map((match, index) => 
                `<div class="suggestion-item" onclick="app.executeQuickSearch(${index})">
                    ${match.name} <span class="suggestion-type">${match.type}</span>
                </div>`
            ).join('');
            results.style.display = 'block';
            
            this.quickSearchActions = matches.slice(0, 6).map(match => match.action);
        } else {
            results.style.display = 'none';
        }
    }

    executeQuickSearch(index) {
        if (this.quickSearchActions && this.quickSearchActions[index]) {
            this.quickSearchActions[index]();
            const headerSearch = document.getElementById('header-search');
            const results = document.getElementById('quick-search-results');
            
            if (headerSearch) headerSearch.value = '';
            if (results) results.style.display = 'none';
        }
    }

    populateCategories() {
        const categoriesGrid = document.getElementById('categories-grid');
        
        if (categoriesGrid) {
            categoriesGrid.innerHTML = Object.entries(this.categories).map(([name, category]) => `
                <div class="category-card" onclick="app.viewCategory('${name}')">
                    <div class="category-header">
                        <div class="category-icon">${category.icon}</div>
                        <div class="category-name">${name}</div>
                    </div>
                    <div class="category-description">${category.description}</div>
                    <div class="category-count">${category.count} medicines</div>
                </div>
            `).join('');
        }
    }

    viewCategory(categoryName) {
        this.switchTab('medicine-search');
        this.showMessage(`Viewing category: ${categoryName}`, 'success');
    }

    showMedicineSuggestions(query) {
        const suggestions = document.getElementById('medicine-suggestions');
        
        if (!suggestions || !query.trim()) {
            if (suggestions) suggestions.style.display = 'none';
            return;
        }

        const matches = [];
        Object.entries(this.medicineData).forEach(([key, medicine]) => {
            if (medicine.generic_name.toLowerCase().includes(query.toLowerCase())) {
                matches.push({ name: medicine.generic_name, type: 'Generic', key: key });
            }
            medicine.brand_names.forEach(brand => {
                if (brand.toLowerCase().includes(query.toLowerCase())) {
                    matches.push({ name: brand, type: 'Brand', key: key });
                }
            });
        });

        if (matches.length > 0) {
            suggestions.innerHTML = matches.slice(0, 6).map(match => 
                `<div class="suggestion-item" onclick="app.selectMedicine('${match.key}', '${match.name}')">
                    ${match.name} <span class="suggestion-type">${match.type}</span>
                </div>`
            ).join('');
            suggestions.style.display = 'block';
        } else {
            suggestions.style.display = 'none';
        }
    }

    selectMedicine(key, name) {
        const medicineSearch = document.getElementById('medicine-search');
        const suggestions = document.getElementById('medicine-suggestions');
        
        if (medicineSearch) medicineSearch.value = name;
        if (suggestions) suggestions.style.display = 'none';
        this.searchMedicine(key);
    }

    searchMedicine(medicineKey = null) {
        const medicineSearchInput = document.getElementById('medicine-search');
        const query = medicineSearchInput ? medicineSearchInput.value.trim().toLowerCase() : '';
        
        if (!query && !medicineKey) {
            this.showMessage('Please enter a medicine name', 'error');
            return;
        }

        let foundMedicine = null;
        let foundKey = medicineKey;

        if (!medicineKey) {
            Object.entries(this.medicineData).forEach(([key, medicine]) => {
                if (medicine.generic_name.toLowerCase().includes(query) || 
                    medicine.brand_names.some(brand => brand.toLowerCase().includes(query))) {
                    foundMedicine = medicine;
                    foundKey = key;
                }
            });
        } else {
            foundMedicine = this.medicineData[medicineKey];
        }

        if (foundMedicine) {
            this.displayMedicineInfo(foundMedicine, foundKey);
            this.addToRecent(foundMedicine.generic_name, 'Medicine');
        } else {
            this.showMessage('Medicine not found in our database', 'error');
            const medicineResults = document.getElementById('medicine-results');
            if (medicineResults) medicineResults.classList.add('hidden');
        }
    }

    displayMedicineInfo(medicine, medicineKey) {
        const elements = {
            name: document.getElementById('medicine-name'),
            brandNames: document.getElementById('brand-names'),
            category: document.getElementById('medicine-category'),
            indications: document.getElementById('medicine-indications'),
            purpose: document.getElementById('medicine-purpose'),
            dosing: document.getElementById('medicine-dosing'),
            precautions: document.getElementById('medicine-precautions'),
            sideEffects: document.getElementById('medicine-side-effects'),
            warnings: document.getElementById('medicine-warnings')
        };

        if (elements.name) elements.name.textContent = medicine.generic_name;
        if (elements.brandNames) elements.brandNames.textContent = `Brand names: ${medicine.brand_names.join(', ')}`;
        if (elements.category) elements.category.textContent = medicine.category;
        
        if (elements.indications) {
            elements.indications.innerHTML = medicine.indications.map(indication => `<li>${indication}</li>`).join('');
        }
        
        if (elements.purpose) elements.purpose.textContent = medicine.purpose;
        
        if (elements.dosing) {
            let dosingHtml = `<p><strong>Adult Dosing:</strong> ${medicine.age_restrictions.adult_dosing}</p>`;
            if (medicine.age_restrictions.pediatric_dosing) {
                dosingHtml += `<p><strong>Pediatric Dosing:</strong> ${medicine.age_restrictions.pediatric_dosing}</p>`;
            }
            elements.dosing.innerHTML = dosingHtml;
        }
        
        if (elements.precautions) {
            elements.precautions.innerHTML = medicine.precautions.map(precaution => `<li>${precaution}</li>`).join('');
        }
        
        if (elements.sideEffects) {
            elements.sideEffects.innerHTML = medicine.common_side_effects.map(effect => `<li>${effect}</li>`).join('');
        }
        
        if (elements.warnings) {
            elements.warnings.innerHTML = medicine.serious_warnings.map(warning => `<li>${warning}</li>`).join('');
        }
        
        this.displayAgeGenderAlerts(medicine, medicineKey);
        
        const medicineResults = document.getElementById('medicine-results');
        if (medicineResults) medicineResults.classList.remove('hidden');
    }

    displayAgeGenderAlerts(medicine, medicineKey) {
        const alertsDiv = document.getElementById('age-gender-alerts');
        if (!alertsDiv) return;
        
        let alerts = [];

        if (this.userProfile) {
            const userAgeInMonths = this.userProfile.ageInMonths;
            const minAge = medicine.age_restrictions.min_age_months;
            
            if (userAgeInMonths < minAge) {
                alerts.push({
                    type: 'error',
                    message: `⚠️ NOT SUITABLE: This medicine is not recommended for your age group.`
                });
            } else {
                alerts.push({
                    type: 'success',
                    message: `✓ AGE APPROPRIATE: This medicine is suitable for your age group.`
                });
            }

            // Check for specific conditions
            if (this.userProfile.conditions && this.userProfile.conditions.includes('heart-condition') && medicineKey === 'pseudoephedrine') {
                alerts.push({
                    type: 'error',
                    message: `🚫 HEART CONDITION: This medicine may not be suitable with your heart condition.`
                });
            }

            if (this.userProfile.conditions && this.userProfile.conditions.includes('pregnant')) {
                const hasPregnancyWarning = medicine.gender_considerations.some(consideration => 
                    consideration.toLowerCase().includes('avoid') && consideration.toLowerCase().includes('pregnancy'));
                
                if (hasPregnancyWarning) {
                    alerts.push({
                        type: 'error',
                        message: `🚫 PREGNANCY: This medicine should be avoided during pregnancy.`
                    });
                } else {
                    alerts.push({
                        type: 'success',
                        message: `✓ PREGNANCY: This medicine is generally safe during pregnancy.`
                    });
                }
            }
        } else {
            alerts.push({
                type: 'warning',
                message: '⚠️ Please complete your profile for personalized safety recommendations.'
            });
        }

        alertsDiv.innerHTML = alerts.map(alert => 
            `<div class="alert alert--${alert.type}">${alert.message}</div>`
        ).join('');
    }

    showSymptomSuggestions(query) {
        const suggestions = document.getElementById('symptom-suggestions');
        
        if (!suggestions || !query.trim()) {
            if (suggestions) suggestions.style.display = 'none';
            return;
        }

        const symptoms = Object.keys(this.symptomMappings);
        const matches = symptoms.filter(symptom => 
            symptom.toLowerCase().includes(query.toLowerCase()) &&
            !this.selectedSymptoms.includes(symptom)
        );

        if (matches.length > 0) {
            suggestions.innerHTML = matches.slice(0, 6).map(symptom => 
                `<div class="suggestion-item" onclick="app.addSymptomFromSuggestion('${symptom}')">
                    ${symptom.charAt(0).toUpperCase() + symptom.slice(1).replace('_', ' ')}
                </div>`
            ).join('');
            suggestions.style.display = 'block';
        } else {
            suggestions.style.display = 'none';
        }
    }

    addSymptomFromSuggestion(symptom) {
        this.addSymptom(symptom);
        const symptomSearch = document.getElementById('symptom-search');
        const suggestions = document.getElementById('symptom-suggestions');
        
        if (symptomSearch) symptomSearch.value = '';
        if (suggestions) suggestions.style.display = 'none';
    }

    addSymptom(symptom) {
        if (!symptom || this.selectedSymptoms.includes(symptom)) return;
        
        if (this.symptomMappings[symptom]) {
            this.selectedSymptoms.push(symptom);
            this.displaySelectedSymptoms();
        } else {
            this.showMessage(`"${symptom}" is not in our symptom database`, 'error');
        }
    }

    displaySelectedSymptoms() {
        const container = document.getElementById('selected-symptoms');
        if (!container) return;
        
        container.innerHTML = this.selectedSymptoms.map(symptom => 
            `<div class="symptom-tag">
                ${symptom.charAt(0).toUpperCase() + symptom.slice(1).replace('_', ' ')}
                <button class="remove-symptom" onclick="app.removeSymptom('${symptom}')">×</button>
            </div>`
        ).join('');
    }

    removeSymptom(symptom) {
        this.selectedSymptoms = this.selectedSymptoms.filter(s => s !== symptom);
        this.displaySelectedSymptoms();
    }

    checkSymptoms() {
        if (this.selectedSymptoms.length === 0) {
            this.showMessage('Please select at least one symptom', 'error');
            return;
        }

        const recommendations = this.getRecommendations();
        this.displayRecommendations(recommendations);
        
        const symptomResults = document.getElementById('symptom-results');
        if (symptomResults) symptomResults.classList.remove('hidden');
        
        this.addToRecent(`Symptoms: ${this.selectedSymptoms.join(', ')}`, 'Analysis');
        this.showMessage('Recommendations generated successfully!', 'success');
    }

    getRecommendations() {
        const recommendedMedicines = new Set();
        
        this.selectedSymptoms.forEach(symptom => {
            const mapping = this.symptomMappings[symptom];
            if (mapping && mapping.primary_recommendations) {
                mapping.primary_recommendations.forEach(medicine => {
                    recommendedMedicines.add(medicine);
                });
            }
        });

        const recommendations = Array.from(recommendedMedicines).map(medicineKey => {
            const medicine = this.medicineData[medicineKey];
            if (!medicine) return null;
            
            const suitability = this.checkSuitability(medicine, medicineKey);
            
            return {
                key: medicineKey,
                medicine: medicine,
                suitability: suitability,
                relevantSymptoms: this.selectedSymptoms.filter(symptom => {
                    const mapping = this.symptomMappings[symptom];
                    return mapping && mapping.primary_recommendations.includes(medicineKey);
                })
            };
        }).filter(rec => rec !== null);

        const order = { 'suitable': 0, 'caution': 1, 'not-suitable': 2 };
        recommendations.sort((a, b) => order[a.suitability.class] - order[b.suitability.class]);

        return recommendations;
    }

    checkSuitability(medicine, medicineKey) {
        if (!this.userProfile) {
            return {
                class: 'caution',
                text: 'Profile Needed',
                reason: 'Complete your profile for personalized recommendations'
            };
        }

        const userAgeInMonths = this.userProfile.ageInMonths;
        const minAge = medicine.age_restrictions.min_age_months;
        
        if (userAgeInMonths < minAge) {
            return {
                class: 'not-suitable',
                text: 'Not Suitable',
                reason: 'Too young for this medication'
            };
        }

        // Check for heart condition with pseudoephedrine
        if (this.userProfile.conditions && this.userProfile.conditions.includes('heart-condition') && medicineKey === 'pseudoephedrine') {
            return {
                class: 'not-suitable',
                text: 'Not Suitable',
                reason: 'Not recommended with heart conditions'
            };
        }

        return {
            class: 'suitable',
            text: 'Suitable',
            reason: 'Appropriate for your profile'
        };
    }

    displayRecommendations(recommendations) {
        const container = document.getElementById('medicine-recommendations');
        if (!container) return;
        
        if (recommendations.length === 0) {
            container.innerHTML = '<p>No suitable medicine recommendations found for your symptoms.</p>';
            return;
        }
        
        container.innerHTML = recommendations.map(rec => `
            <div class="recommendation-item">
                <div class="recommendation-header">
                    <div class="medicine-name-rec">${rec.medicine.generic_name}</div>
                    <div class="suitability-badge ${rec.suitability.class}">${rec.suitability.text}</div>
                </div>
                <div class="recommendation-details">
                    <p><strong>For symptoms:</strong> ${rec.relevantSymptoms.map(s => s.charAt(0).toUpperCase() + s.slice(1).replace('_', ' ')).join(', ')}</p>
                    <p><strong>Purpose:</strong> ${rec.medicine.purpose}</p>
                    <p><strong>Brand names:</strong> ${rec.medicine.brand_names.join(', ')}</p>
                    <p><strong>Category:</strong> ${rec.medicine.category}</p>
                    <p><strong>Assessment:</strong> ${rec.suitability.reason}</p>
                    ${rec.suitability.class === 'not-suitable' ? '<p><strong>⚠️ Important:</strong> This medicine is not recommended for you based on your profile.</p>' : ''}
                </div>
            </div>
        `).join('');
    }

    showMessage(message, type = 'success') {
        const container = document.getElementById('message-container');
        if (!container) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message message--${type}`;
        messageDiv.textContent = message;
        
        container.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    window.app = new MediCareProApp();
});

// Fallback initialization
if (document.readyState !== 'loading') {
    window.app = new MediCareProApp();
}