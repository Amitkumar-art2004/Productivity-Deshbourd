// Open Features
function openFeaturse(){
var allElems = document.querySelectorAll('.elem')
var fullElemPage = document.querySelectorAll('.fullElem');
var FullElemPageBackBtn = document.querySelectorAll('.fullElem .back');
allElems.forEach(function(elem){
    elem.addEventListener('click',function(){
        // console.log(elem.id);
        fullElemPage[elem.id].style.display = 'block';
    })
})
FullElemPageBackBtn.forEach(function(back){
    back.addEventListener('click',function(){
        // console.log(back);
        fullElemPage[back.id].style.display = 'none';
        
    })
})
}
openFeaturse();

// TODO list
function todoList(){
    var currentTask = []
// localStorage.clear();

if(localStorage.getItem('currentTask')){
    // console.log('Task list is full');
    currentTask = JSON.parse(localStorage.getItem('currentTask'))

}else{
    console.log('Task list is empty');
}

function renderTask(){
    var allTask = document.querySelector('.alltask')
    var sum = ''
    currentTask.forEach(function(elem,idx){
        // console.log(elem.details)
        sum += `<div class="task">
        <h5>${elem.task}<span class=${elem.imp}>imp</span></h5>
        <button id=${idx}>Mark as Complete</button>
    </div>`
    })
    // console.log(sum)
    allTask.innerHTML =sum
    localStorage.setItem('currentTask',JSON.stringify(currentTask))


    // Remove Task
    var markCompletedBtn = document.querySelectorAll('.task button')
    // console.log(markCompletedBtn);
    markCompletedBtn.forEach(function(btn){
        btn.addEventListener('click',function(){
            // console.log(currentTask[btn.id]);
            currentTask.splice(btn.id,1)
            renderTask();
            // location.reload();
        })
    })
}
renderTask();

var form = document.querySelector('.addtask form')
let taskInput = document.querySelector('.addtask form input')
let taskDetailsInput = document.querySelector('.addtask form textarea')
let taskCheckBox = document.querySelector('.addtask form #check')

form.addEventListener('submit',function(load){
    load.preventDefault();  // To prevent form default beheviour
    // console.log(taskInput.value,taskDetailsInput.value,taskCheckBox.checked)
    currentTask.push(
    {   task:taskInput.value,
        details:taskDetailsInput.value,
        imp:taskCheckBox.checked
    })
    renderTask();
    // location.reload()

    taskInput.value= ''
    taskDetailsInput.value = ''
    taskCheckBox.checked = ''
    // console.log(currentTask)
})

}
todoList();

//  Daily Planner

function dailyPlanner(){
    var dayPlanner = document.querySelector(".day-planner")
    var dayPlanData = JSON.parse(localStorage.getItem('dayPlanData')) || {}

    var hour = Array.from({length:18}, (elem, idx)=>`${6+idx}:00 - ${7+idx}:00`)
    // console.log(elem);
    // console.log(hour)
    var wholedaySum = ''


    hour.forEach(function(elem,idx){
        // console.log(elem)
        // console.log(dayPlanData[idx] || '')
        var savedData = dayPlanData[idx] || ''

        wholedaySum += `<div class="day-planner-time">
                <p>${elem}</p>
                <input id = ${idx} type="text" name="" id="" placeholder="..........." value = ${savedData}>
            </div>`
    })

    // console.log(wholedaySum)
    dayPlanner.innerHTML = wholedaySum
    var dayPlannerInput = document.querySelectorAll('.day-planner input')


    // console.log(dayPlannerInput)
    dayPlannerInput.forEach(function(elem){
        // console.log(elem.value)
        elem.addEventListener('input', function(){
            // console.log(elem.id)
            dayPlanData[elem.id] = elem.value
            // console.log(dayPlanData)
            localStorage.setItem('dayPlanData',JSON.stringify(dayPlanData))
        })
    })
}
dailyPlanner();

// Motivational Quote

function MotivationalQuote(){
    var motivationQuoteContent = document.querySelector('.motivation-2 h1')
    var motivationAuthor = document.querySelector('.motivation-3 h2')

    async function fetchQuote() {
        let response = await fetch('https://dummyjson.com/quotes/random')
        // console.log(await response.json())
        let data = await response.json()
        // console.log(data.author);
        motivationQuoteContent.innerHTML = data.quote;
        motivationAuthor.innerHTML = data.author

    }

    fetchQuote()
}
 MotivationalQuote();

// Pomodoro Timer

function pomodoroTimer(){
    let timer = document.querySelector('.pomo-timer h1')
    var startBtn =  document.querySelector('.pomo-timer .start-timer')
    var pauseBtn =  document.querySelector('.pomo-timer .pause-timer')
    var resetBtn =  document.querySelector('.pomo-timer .reset-timer')
    var session = document.querySelector('.pomodoro-fullpage .session')
    var isWorkSession = true


    var timerInterval =null
    let totalSeconds = 25*60
    //  console.log(totalSeconds)

    function upDateTimer(){
        let minuts = Math.floor(totalSeconds/60);
        let seconds = totalSeconds%60;
        // console.log(minuts,seconds)
        timer.innerHTML = `${String(minuts).padStart('2','0')}:${String(seconds).padStart('2','0')}`
    }


    function startTimer(){
        clearInterval(timerInterval)
        if(isWorkSession){
            timerInterval = setInterval(()=>{
                if(totalSeconds>0){
                    totalSeconds--
                    upDateTimer()
                }
                else{
                    isWorkSession = false
                    clearInterval(timerInterval)
                    timer.innerHTML = '05:00'
                    session.innerHTML = 'Take a Break'
                    session.style.backgroundColor = '#FEBA17'
                    session.style.color = '#381c0a'
                    totalSeconds=5*60
                }
            },1000)
        }else{
            timerInterval = setInterval(()=>{
                if(totalSeconds>0){
                    totalSeconds--
                    upDateTimer()
                }
                else{
                    isWorkSession = true
                    clearInterval(timerInterval)
                    timer.innerHTML = '25:00'
                    session.innerHTML = 'Work Session'
                    session.style.backgroundColor = 'rgb(9, 138, 89)'
                    totalSeconds = 25*60

                }
            },1000)
        }
    }

    function pauseTimer(){
        clearInterval(timerInterval)
    }

    function resetTimer(){
        totalSeconds = 25*60
        clearInterval(timerInterval)
        upDateTimer()
    }

    startBtn.addEventListener('click',startTimer)
    pauseBtn.addEventListener('click',pauseTimer)
    resetBtn.addEventListener('click',resetTimer)

}

pomodoroTimer();



function weather(){
    var header1Time =document.querySelector('.header1 h1')
    var header1Date =document.querySelector('.header1 h2')
    var header2Temp =document.querySelector('.header2 h2')
    var header2Condition =document.querySelector('.header2 h4')
    var Precipitation =document.querySelector('.header2 .Precipitation')
    var Humidity =document.querySelector('.header2 .Humidity')
    var Wind =document.querySelector('.header2 .Wind')
    var data = null
    var city = 'Chandigarh';
    var apikey = 'b70e1ed0dcfe401c94e171417251808'

    async function weatherAPICall(){
        var response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${apikey}&q=${city}`)
        // console.log(response)
        data = await response.json()
        // console.log(data.current.temp_c)
        header2Temp.innerHTML = `${data.current.temp_c}°C`
        header2Condition.innerHTML = `${data.current.condition.text}`
        Wind.innerHTML = `Wind: ${data.current.wind_kph} km/h`
        Humidity.innerHTML = `Humidity:${data.current.humidity}%`
        Precipitation.innerHTML = `Heat Index: ${data.current.heatindex_c}`
    }
    weatherAPICall()

    function timeDate(){
        const totaldayOfWeek = ['Sunday','Monday','Tuesday','Wednesday','Thusday','Friday','Saturday']
        const monthName = ['January','February','March','April','May','June','July','August','September','October','November','December']
        date = new Date()
        var dayOfWeek = totaldayOfWeek[date.getDay()]
        var hours = date.getHours()
        var minuts = date.getMinutes()
        var seconds = date.getSeconds()
        var tarik = date.getDay()
        var month = monthName[date.getMonth()]
        var year = date.getFullYear()
        header1Date.innerHTML = `${tarik} ${month} ${year}`
        // console.log(dayOfWeek[date.getDay()])

        if(hours>12){
            header1Time.innerHTML = `${dayOfWeek}, ${String(hours-12).padStart('2','0')}:${String(minuts).padStart('2','0')}:${String(seconds).padStart('2','0')} PM`

        }else{
            header1Time.innerHTML = `${dayOfWeek}, ${String(hours-12).padStart('2','0')}:${String(minuts).padStart('2','0')}:${String(seconds).padStart('2','0')} AM`
        }
    }
    setInterval(()=>{
        timeDate()
    },1000)
}
weather();


function theme(){
    var theme = document.querySelector('.theme')
    var rootElement = document.documentElement
    var flag = 0
    theme.addEventListener('click',function(){
        // console.log("hello")
        if(flag == 0){
            rootElement.style.setProperty('--pri','#F8F4E1')
            rootElement.style.setProperty('--sec','#222831')
            rootElement.style.setProperty('--tre1','#948979')
            rootElement.style.setProperty('--tre2','#393E46')
            flag = 1;
        }
        else if(flag == 1){
            rootElement.style.setProperty('--pri','#F1EFEC')
            rootElement.style.setProperty('--sec','#030303')
            rootElement.style.setProperty('--tre1','#D4C9BE')
            rootElement.style.setProperty('--tre2','#123458')
            flag=2
        }else if(flag ==2){
            rootElement.style.setProperty('--pri','#F8F4E1')
            rootElement.style.setProperty('--sec','#381c0a')
            rootElement.style.setProperty('--tre1','#FEBA17')
            rootElement.style.setProperty('--tre2','#74512D')
            flag = 0;
        }
    })

}
theme();