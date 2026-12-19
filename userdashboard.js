const tabLinks = document.querySelectorAll(".nav-link[data-tab]");
const tabPanels = document.querySelectorAll(".tab-panel");

const defaultBooks=[
    {Title:"The Lord of the rings", Synopsis:"The title refers to the story's main antagonist, the Dark Lord Sauron, who in an earlier age created the One Ring\
        allowing him to rule the other Rings of Power given to men, dwarves, and elves, in his campaign to conquer all of Middle-earth.\
        From homely beginnings in the Shire, a hobbit land reminiscent of the English countryside, the story ranges across Middle-earth,\
        following the quest to destroy the One Ring, seen mainly through the eyes of the hobbits Frodo, Sam, Merry, and Pippin", Image_File:"assets/Lordofrings.jpg", Quantity:2, BorrowedBy:["demo"], author: "J. R. R. Tolkien"},

    {Title:"The Hound of the Baskervilles", Synopsis:"The Hound of the Baskervilles is the third of the four crime novels by British writer \
                                                      Arthur Conan Doyle featuring the detective Sherlock Holmes. Originally serialised in \
                                                      The Strand Magazine from August 1901 to April 1902, it is set largely on Dartmoor, \
                                                      Devon, in England's West Country, and follows Holmes and Watson investigating the legend\
                                                       of a fearsome, diabolical hound of supernatural origin.", Image_File:"assets/HoundofBaskerville.jpg", Quantity:2, BorrowedBy:[], author: "Arthur Conan Doyle"},

    {Title:"Crime and Punishment", Synopsis:"The protagonist, a destitute former law student named \
                                             Raskolnikov, commits the titular crime on approximately page 75 of 500. On the other hand, \
                                             the rest of the story—the punishment—is like walking a highwire over the Grand Canyon while \
                                             trying to shave with a straight razor.", Image_File:"assets/CrimeAndPunishment.jpg", Quantity:2, BorrowedBy:[], author: "Fyodor Dostevsky"},

    {Title:"The Hobbit", Synopsis:"The Hobbit is set in Middle-earth and follows home-loving Bilbo Baggins, \
                                the titular hobbit who joins the wizard Gandalf and the thirteen dwarves of Thorin's Company on a quest to\
                                reclaim the dwarves' home and treasure from the dragon Smaug. Bilbo's journey takes him from his peaceful\
                                rural surroundings into more sinister territory. The story is told in the form of a picaresque or episodic\
                                quest; several chapters introduce a new type of monster or threat as Bilbo progresses through the landscape", Image_File:"assets/TheHobbit.jpg", Quantity:2, BorrowedBy:[],author: "J. R. R. Tolkien"},

    {Title:"Concept Of Physics", Synopsis:"A deep dive into conceptual and differential physics" ,Image_File: "assets/concept-of-physics.webp", Quantity: 16, BorrowedBy:[], author: "HC Verma"},
];

if (! localStorage.getItem("Books")){
    localStorage.setItem("Books", JSON.stringify(defaultBooks));
}
const books = JSON.parse(localStorage.getItem("Books"));
const book_container = document.getElementById("book-container")
const book_template = document.getElementById("books-template");
const current_user = localStorage.getItem("loggedInAs");

books.forEach(books => {
    const card = book_template.content.cloneNode(true);
    const synopsis = card.querySelector(".synopsis");
    const readmore_button = card.querySelector(".readmore");
    const borrow_button = card.querySelector(".borrow-btn");

    card.querySelector(".title").textContent = books.Title;
    card.querySelector(".synopsis").textContent = books.Synopsis;
    card.querySelector(".book-img").src = books.Image_File;
    synopsis.textContent = books.Synopsis;

  
    // Attach the borrow functionality
    borrow_button.addEventListener("click", () => {
        borrow(books.Title, borrow_button);
    });
    
    readmore_button.addEventListener("click", ()=> {
      if (synopsis.classList.contains("expanded")){
        synopsis.classList.remove("expanded");
      }
      else{
        synopsis.classList.add("expanded");
      }
    })
    
    books.BorrowedBy.forEach(user=>{
      if (current_user === user ){
        borrow_button.classList.add("disabled");
        borrow_button.textContent = "Borrowed";
        borrow_button.classList.add("theme-success");
      }
    })
    
    // Append the card to the container
    book_container.appendChild(card);
  
    const observer = new ResizeObserver(() => {
      if (synopsis.offsetHeight > 0) {
        const shortened_height = synopsis.offsetHeight;
        synopsis.classList.add("expanded");
        const expanded_height = synopsis.offsetHeight;
        synopsis.classList.remove("expanded");

        if (shortened_height >= expanded_height) {
          readmore_button.style.display = "none";
        }

        observer.disconnect();
      }
    });
    observer.observe(synopsis);
});

function showTab(tabName) {
  const selectedPanel = document.querySelector(`.tab-panel.${tabName}`);

  if (!selectedPanel) {
    return;
  }

  tabPanels.forEach((panel) => {
    panel.style.display = panel === selectedPanel ? "block" : "none";
  });

  tabLinks.forEach((link) => {
    const isActive = link.dataset.tab === tabName;
    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function borrow(title, borrow_button){
  books.forEach(books => {
    console.log(title);
    if (books.Title == title){
      books.BorrowedBy.push(current_user);
    }
    books.BorrowedBy.forEach(user=>{
      if (current_user === user ){
        borrow_button.classList.add("disabled");
        borrow_button.textContent = "Borrowed";
        borrow_button.classList.add("theme-success");
      }
    })
  })
  
  localStorage.setItem("Books", JSON.stringify(books));
}

tabLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showTab(link.dataset.tab);
  });
});

showTab("book-available");
