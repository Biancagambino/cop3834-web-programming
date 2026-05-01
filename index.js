/// petition signature
document.getElementById('sign-petition').addEventListener('submit', function(event) {
    event.preventDefault();
    validateForm();
  });
  
  const validateForm = () => {
    let containsErrors = false;
  
    let petitionInputs = document.getElementById("sign-petition").elements;
  
    let person = {
      name: petitionInputs[0].value.trim(),
      hometown: petitionInputs[1].value.trim(),
      email: petitionInputs[2].value.trim()
    };
  
    const nameField = petitionInputs[0];
    const hometownField = petitionInputs[1];
    const emailField = petitionInputs[2];
  
    const nameError = document.getElementById('name-error');
    const hometownError = document.getElementById('hometown-error');
    const emailError = document.getElementById('email-error');
  
    // Clear previous errors
    nameError.textContent = '';
    hometownError.textContent = '';
    emailError.textContent = '';
  
    nameField.style.border = "";
    hometownField.style.border = "";
    emailField.style.border = "";
  
    // Validate inputs
    if (person.name === "") {
      nameError.textContent = "Name is required.";
      nameField.style.border = "2px solid red";
      containsErrors = true;
    }
  
    if (person.hometown === "") {
      hometownError.textContent = "Hometown is required.";
      hometownField.style.border = "2px solid red";
      containsErrors = true;
    }
  
    if (person.email === "" || !person.email.includes("@")) {
      emailError.textContent = "Valid email is required.";
      emailField.style.border = "2px solid red";
      containsErrors = true;
    }
  
    // If valid, check for duplicates
    if (!containsErrors) {
      const signatureList = document.getElementById('signature-list');
      const existingSignatures = Array.from(signatureList.getElementsByTagName('li'));
  
      const isDuplicate = existingSignatures.some(item =>
        item.textContent.toLowerCase().includes(person.name.toLowerCase()) &&
        item.textContent.toLowerCase().includes(person.email.toLowerCase())
      );
  
      if (isDuplicate) {
        alert("You have already signed the petition!");
        return;
      }
  
      addSignature(person);
      toggleModal(person);
      document.getElementById("sign-petition").reset();
    }
  };
  
    // Separate and reusable
  const addSignature = (person) => {
    const signatureList = document.getElementById('signature-list');
    const newSignature = document.createElement('li');
    newSignature.textContent = `${person.name} - ${person.email}`;
    signatureList.appendChild(newSignature);
  };
  
/// globe animation
  const currentGlobe = document.getElementById('globe-current');
  const nextGlobe = document.getElementById('globe-next');
  const totalFrames = 6;
  let currentFrame = 1;
  
  const frameTexts = {
    2: document.getElementById('text2'),
    3: document.getElementById('text3'),
    4: document.getElementById('text4'),
    5: document.getElementById('text5'),
    6: document.getElementById('text6'),
  };

const preloadFrames = () => {
  for (let i = 1; i <= totalFrames; i++) {
    const img = new Image();
    img.src = `frames/frame${i}.png`;
  }
};
preloadFrames(); 
  
  window.addEventListener('scroll', () => {
    const section = document.querySelector('.globe-section');
    const scrollWrapper = document.querySelector('.scroll-wrapper');
  
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const scrollY = window.scrollY;
  
    const wrapperHeight = scrollWrapper.offsetHeight;
  
    // Calculate scroll within section
    const scrollPosition = scrollY - sectionTop;
    const maxScrollable = sectionHeight - wrapperHeight;
    const progress = Math.min(scrollPosition / maxScrollable, 1);
  
    // Determine frame from progress
    const frame = Math.min(
      totalFrames,
      Math.max(1, Math.round(progress * totalFrames))
    );
  
    // Only update if frame changes
    if (frame !== currentFrame) {
      nextGlobe.src = `frames/frame${frame}.png`;
      nextGlobe.style.opacity = 1;
      currentGlobe.style.opacity = 0;
  
      setTimeout(() => {
        currentGlobe.src = nextGlobe.src;
        currentGlobe.style.opacity = 1;
        nextGlobe.style.opacity = 0;
        currentFrame = frame;
      }, 400);
  
      // Update visible text
      Object.values(frameTexts).forEach(el => el.classList.remove('active'));
      if (frameTexts[frame]) {
        frameTexts[frame].classList.add('active');
      }
    }
  });

/// Modal
const toggleModal = (person) => {
    const modal = document.getElementById('thanks-modal');
    const modalContent = document.getElementById('thanks-modal-content');
  
    modalContent.textContent = `Thank you, ${person.name} from ${person.hometown}, for signing the petition to raise awareness of environmental impacts!! 🎉`;
    modal.style.display = 'flex';
  
    setTimeout(() => {
      modal.style.display = "none";
    }, 10000);
  };
  
/// Close Modal Button
  const closeButton = document.getElementById('close-button');
  
  const closeModal = () => {
    const modal = document.getElementById('thanks-modal');
    modal.style.display = 'none';
  };
  
  closeButton.addEventListener('click', closeModal);
    
  
/// toggle dark mode button
let themeButton = document.getElementById("theme-button");
const toggleDarkMode = () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  
  if (isDark) {
      themeButton.style.backgroundColor = "#125E66"; 
      themeButton.style.color = "#EAF7F3";           
  } else {
      themeButton.style.backgroundColor = "#2E8B8B"; 
      themeButton.style.color = "#EAF7F3";           
  }
};
themeButton.addEventListener("click", toggleDarkMode);


/// scroll animation
let animation = {
    revealDistance: 150,
    initialOpacity: 0,
    transitionDelay: 0,
    transitionDuration: '1s',
    transitionProperty: 'all',
    transitionTimingFunction: 'ease'
  };
  
  const revealableContainers = document.querySelectorAll('.revealable');
  let scrollAnimationEnabled = true; 
  
  const reveal = () => {
    if (!scrollAnimationEnabled) return;
  
    for (let i = 0; i < revealableContainers.length; i++) {
      let windowHeight = window.innerHeight;
      let elementTop = revealableContainers[i].getBoundingClientRect().top;
      let revealPoint = 150;
  
      if (elementTop < windowHeight - revealPoint) {
        revealableContainers[i].classList.add('active');
      } else {
        revealableContainers[i].classList.remove('active');
      }
    }
  };
  
  window.addEventListener('scroll', reveal);
  window.addEventListener('load', reveal); 
  
  
  /// toggle scroll animation
  const toggleButton = document.getElementById('scroll-toggle');
  
  toggleButton.addEventListener('click', () => {
    scrollAnimationEnabled = !scrollAnimationEnabled;
  
    toggleButton.classList.toggle('active');
    
    if (!scrollAnimationEnabled) {
      revealableContainers.forEach(el => el.classList.add('active'));
    } else {
      reveal();
    }
  });