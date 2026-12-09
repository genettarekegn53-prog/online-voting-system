// LOAD VOTES
let votes;
if(localStorage.getItem("votes")!==null){
    votes=JSON.parse(localStorage.getItem("votes"));
}else{
    votes={abebe:0,kebede:0,almaz:0};
}

// LOAD VOTED IDS
let votedIDs;
if(localStorage.getItem("votedIDs")!==null){
    votedIDs=JSON.parse(localStorage.getItem("votedIDs"));
}else{
    votedIDs=[];
}

// CAST VOTE
function castVote(){
    let voterID=document.getElementById("voter-id").value.trim();
    let candidate=document.getElementById("candidate").value;
    let message=document.getElementById("message");

    if(voterID===""){
        message.textContent="Please enter your voter ID.";
        return;
    }

    if(candidate===""){
        message.textContent="Please select a candidate.";
        return;
    }

    voterID=voterID.toUpperCase();

    if(votedIDs.includes(voterID)){
        message.textContent="You have already voted.";
        return;
    }

    if(candidate==="abebe"){
        votes.abebe++;
    }else if(candidate==="kebede"){
        votes.kebede++;
    }else if(candidate==="almaz"){
        votes.almaz++;
    }

    votedIDs.push(voterID);

    localStorage.setItem("votes",JSON.stringify(votes));
    localStorage.setItem("votedIDs",JSON.stringify(votedIDs));

    message.textContent="Your vote was successful.";

    document.getElementById("voter-id").value="";
    document.getElementById("candidate").value="";
}

// ADMIN LOGIN
function adminLogin(){
    let adminID=document.getElementById("admin-id").value;
    let password=document.getElementById("admin-password").value;
    let adminMessage=document.getElementById("admin-message");

    if(adminID==="ADMIN001"&&password==="Esuba@123"){
        document.getElementById("admin-login").style.display="none";
        document.getElementById("admin-results").style.display="block";
        adminMessage.textContent="";
        displayResults();
    }else{
        adminMessage.textContent="Invalid admin ID or password.";
    }
}

// DISPLAY RESULTS
function displayResults(){
    let totalVotes=votes.abebe+votes.kebede+votes.almaz;

    document.getElementById("results").innerHTML=
        "<div class='result-item'>"+
        "<span class='result-name'>Abebe</span>"+
        "<span class='result-count'>"+votes.abebe+" votes</span>"+
        "</div>"+
        "<div class='result-item'>"+
        "<span class='result-name'>Kebede</span>"+
        "<span class='result-count'>"+votes.kebede+" votes</span>"+
        "</div>"+
        "<div class='result-item'>"+
        "<span class='result-name'>Almaz</span>"+
        "<span class='result-count'>"+votes.almaz+" votes</span>"+
        "</div>";

    document.getElementById("total").textContent="Total Votes: "+totalVotes;
}

// ADMIN LOGOUT
function adminLogout(){
    document.getElementById("admin-login").style.display="block";
    document.getElementById("admin-results").style.display="none";
    document.getElementById("admin-id").value="";
    document.getElementById("admin-password").value="";
}

// CONTACT FORM
let contactForm=document.getElementById("contact-form");

if(contactForm!==null){
    contactForm.onsubmit=function(event){
        event.preventDefault();
        document.getElementById("contact-response").textContent="Thank you for contacting us!";
        this.reset();
    };
}

// SHOW MORE
function showMore(id,button){
    let info=document.getElementById(id);

    if(info.style.display==="none"){
        info.style.display="block";
        button.textContent="Show Less";
    }else{
        info.style.display="none";
        button.textContent="Show More";
    }
}

// START NEW ELECTION
function startNewElection(){
    if(confirm("Are you sure you want to start a new election?")){
        votes={abebe:0,kebede:0,almaz:0};
        votedIDs=[];

        localStorage.setItem("votes",JSON.stringify(votes));
        localStorage.setItem("votedIDs",JSON.stringify(votedIDs));

        displayResults();
        alert("New election started successfully.");
    }
}