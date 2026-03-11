

const saveiEl = document.getElementById("input-btn")

let myLeads = []


const inputEl = document.getElementById("input-el")
const ulEl = document.getElementById("ul-el")
const delEl = document.getElementById("delete-btn")
const saveEl = document.getElementById("save-btn")



const leads = JSON.parse(localStorage.getItem("myLeads"))

if(leads) {
        myLeads = leads
        render(myLeads)
}

const tabs = [{url: "abc.com"}]


saveEl.addEventListener("click", function() {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs){
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        render(myLeads)
    })
})


delEl.addEventListener("dblclick", function() {
    localStorage.clear()
    myLeads = []
    render(myLeads)


})




saveiEl.addEventListener("click", function() {
    myLeads.push(inputEl.value) /* Value from text field */
    inputEl.value = ""

    localStorage.setItem("myLeads", JSON.stringify(myLeads))

    
    render(myLeads)
})

//optimization
function renderLead() {
    //remove inputEl.value = "" and put
    //add it after renderLeads
    ulEl.innerHTML += "<li>" + inputEl.value + "</li>"
}

function render(leads1) {
    let list = ""
    for(let i = 0; i < leads1.length; i++) {
        list += 
        `<li>
            <a target = '_blank' href = '${leads1[i]}'>${leads1[i]}
            </a>
        </li>`
        /*Another way*/
        //create element li
        //const li = document.createElement("li")
        //set text content
        //li.textContent = myLeads[i]
        //append
        //ulEl.append(li)
    }
    ulEl.innerHTML = list
}

