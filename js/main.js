/* 
Author: Tehmoi Richards 
Course: 133DA 36805
Lesson: 14 Final Project
*/

// 1 The motto message. To have this consistent on every page. story it as a variable

var ourMis = document.getElementById('ourMission');
ourMis.innerHTML = "<em>A world without hunger and homelessness is a world worth fighting for</em>";


var foo = document.getElementById('foo');
foo.innerHTML = '<p><small>Photo by <a href="https://www.freeimages.com/premium-clipart/boy-reading-on-a-pile-books-icons-refer-to-knowledge-5310295">Paladjai</a><br>Copyright by Teh2153971 &copy; 2024 <br></small>Last Modified: <span id="lastModified"></span></p>'
document.getElementById("lastModified").innerHTML = document.lastModified;

//provides the date and time of the last modification to the html doc
/*Above messages are mandatory on every page. modification and mission statement */


// ABOUT SECTION -----------------------------------------------------

// taken from the slide show section. I figured i could reuse this code to showcase other orgs as well as
//use on the about page showing what three things the org focuses on. 
$('#slideshow > div:gt(0)').hide();

setInterval(function(){
    $('#slideshow > div:visible').fadeOut(1000).next('div').fadeIn(1000).end().appendTo('#slideshow');}, 3000) 
    //visible is the selector used for the div because earlier in the code, all the divs are hidden
    //next('div') is used because we are looking specifically for the next div on the list to become visible, by fading in
    //the cycle ends and then repeats because the function is constantly running in the page. 

//Buttons on ABOUT page. forward and back buttons

$('.part1 > div:gt(0)').hide();
// 2 show/hide and functions and 5 if/else statements
function nextP(){
    // grabs the visible part
    var shownDiv = $('.part1:visible');

    shownDiv.hide(); //hides the div

    var newDiv = shownDiv.next('.part1'); //stores the next div
    newDiv.show();//shows the next div, so there is another visible div now.
    console.log(newDiv.length);//checks the length so the below function can work.
    if (newDiv.length === 0){
        //even if newDiv.length is 0 in the console, this wont trigger unless it's ===
        newDiv = $(".part1").first().show();
        //grabs the first in the parts and then shows it again. allowing the loop to continue.
    }
       
    }
    
    function prevP(){
        // grabs the visible part
        var shownDiv = $('.part1:visible');
    
        shownDiv.hide(); //hides the div
    
        var newDiv = shownDiv.prev('.part1'); //stores the next div
        newDiv.show();//shows the previous div, so there is another visible div now.
        console.log(newDiv.length);//checks the length so the below function can work.
        if (newDiv.length === 0){
            //even if newDiv.length is 0 in the console, this wont trigger unless it's ===
            newDiv = $(".part1").last().show();
            //grabs the last in the parts and then shows it again. allowing the loop to continue to the first part1.
        }
           
        }
    // ------------------------------------------------------------------

    // DONATION JQ/JS--------------------------------------------------
        // I really wanted to get things like this working. I takes a bit of pressure
        // I like giving users something to make them feel more in control
        //But I know my boss wouldn't like me using something like this.
        //3. variables
        var wantDono = $('#donoQ');
        var donoForm = $('.donoInput');
function donoCheck(){  
    console.log(wantDono.is(':checked'));
    if (wantDono.is(':checked')){
     donoForm.show();

    }
    else {
        donoForm.hide();
    }
}

function dono(){
    $('.donoInput').show();
}

$("#submit-alert-dono").click(function(e){
    //gets all elements with the input and type of ,submit
    e.preventDefault();
    //4 event handling
    alert('Submission clicked. But values are not storeable at the moment. I considered adding a credit card placeholder, but that would be outside of the scope.')
})

$("#clear-submission").click(function(e){
e.preventDefault();
 $(".donoInput")[0].reset();
})

function loss(){
    alert("I don't know how or when. but the slideshow stopped working. It's imported from the lesson 11. I didn't count it in my total for JS, i just liked it")
}