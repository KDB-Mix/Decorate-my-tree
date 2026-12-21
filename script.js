const tree = document.getElementById("tree")
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");
 
const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");
 
const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

let tapX = 0
let tapY = 0
let giftCount = 0
let placing = false

if (localStorage.getItem("name")) nameInput.value = localStorage.getItem("name")
if (localStorage.getItem("gift")) document.querySelector(`input[value="${localStorage.getItem("gift")}"]`).checked = true

const firebaseConfig = {
  apiKey: "AIzaSyBFBQJHNF7VrIi3H3w4MZ_wQbV04R3HH8U",
  authDomain: "decorate-my-tree-2a5ec.firebaseapp.com",
  databaseURL: "https://decorate-my-tree-2a5ec-default-rtdb.firebaseio.com",
  projectId: "decorate-my-tree-2a5ec",
  storageBucket: "decorate-my-tree-2a5ec.firebasestorage.app",
  messagingSenderId: "507220740345",
  appId: "1:507220740345:web:95d50b8efd5ddd9f737a28"
};

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

function showGift(gift){
  const image = document.createElement("img")

  image.src = "Assets/" + gift.picture
  image.className = "gift"
  image.style.left = gift.x + "%"
  image.style.top = gift.y + "%"

  image.addEventListener("click", () => {
    readGift.src = "Assets/" + gift.picture
    readMessage.textContent = gift.message
    readName.textContent = "from " + gift.name
    readBox.showModal()
  })

  tree.appendChild(image)

  giftCount += 1
  count.textContent = giftCount + " messages!"
}

closeButton.addEventListener("click", () => readBox.close())
formCancel.addEventListener("click", () => writeBox.close());

notebook.on("child_added", (snapshot) => {
  showGift(snapshot.val())
})

hangButton.addEventListener("click", () => {
  placing = true
  hint.hidden = false
  tree.classList.add("placing")
  hangButton.hidden = true
  cancelButton.hidden = false
})

function stopPlacing(){
  placing = false
  hint.hidden = true
  tree.classList.remove("placing")
  hangButton.hidden = false
  cancelButton.hidden = true
}

cancelButton.addEventListener("click", () => stopPlacing())

tree.addEventListener("click", (event) => {
  if (!placing) return

  const box = tree.getBoundingClientRect()
  tapX = Math.floor((event.clientX - box.left) / box.width * 100)
  tapY = Math.floor((event.clientY - box.top) / box.height * 100)

  stopPlacing()
  writeBox.showModal()
})

form.addEventListener("submit", (event) => {
  event.preventDefault()
  const picture = document.querySelector("input[name='gift']:checked").value

  notebook.push({
    name: nameInput.value.trim(),
    message: messageInput.value.trim(),
    picture: picture,
    x: tapX,
    y: tapY
  })

  messageInput.value = ""
  localStorage.setItem("name", nameInput.value)
  localStorage.setItem("gift", picture)
  writeBox.close()
})