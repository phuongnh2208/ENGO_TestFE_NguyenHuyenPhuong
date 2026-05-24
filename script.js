// Section 2 - Accordion behavior
const contentItems = document.querySelectorAll(".content-item");
contentItems.forEach((item) => {
  const header = item.querySelector(".item-header");
  header.addEventListener("click", () => {
    const isOpen = item.classList.contains("active");
    contentItems.forEach((i) => i.classList.remove("active"));
    if (!isOpen) {
      item.classList.add("active");
    }
  });
});


// Section 3 - Tab switching
const s3Links = document.querySelectorAll('.section3 .tabs a');
s3Links.forEach(link => {
    link.addEventListener('click', function(event) {
        event.preventDefault(); 
        const parentTabs = this.parentElement;
        const currentActive = parentTabs.querySelector('a.active');
        if (currentActive) {
            currentActive.classList.remove('active');
        }
        this.classList.add('active');
    });
});