function updateclock() {
    const clock = document.getElementById("clock");
    if(clock) {
        clock.innerHTML = new Date().toLocaleTimeString();
    }
}
updateclock();
setInterval(updateclock, 1000);

//===============ROVER DATA=======================
//Stores the info about all 6 rovers

const rovers = [
    
    { id: "R-01",zone:"Library",status:"Online", battery: 95,temperature: 28, distance: 13.9},
    { id: "R-02",zone:"Canteen",status:"Online", battery: 69,temperature: 29, distance: 24.3},
    { id: "R-03",zone:"Parking",status:"Offline", battery: 55,temperature: 24, distance: 19.7},
    { id: "R-04",zone:"Playground",status:"Online", battery: 78,temperature: 22, distance: 30.4},
    { id: "R-05",zone:"Garden",status:"Online", battery: 86,temperature: 29, distance: 9.6},
    { id: "R-06",zone:"Office",status:"Offline", battery: 89,temperature: 30, distance: 44.2},

];
function updateRoverTable()
{
//updates the rover data in the table
//###############################
//Change online Count
//###############################

const online=rovers.filter(rover => rover.status === "Online").length; 
const OnlineCount = document.getElementById("online-count");
OnlineCount.textContent = online+ "/" +rovers.length;


//###############################
//calculate the average battery level of all rovers
//###############################

const totalBattery = rovers.reduce((sum, rover) => sum + rover.battery, 0);
const average=totalBattery/rovers.length;
const averageBattery=document.getElementById("battery-level");
averageBattery.textContent = Math.round(average) + "%" ;

//###############################
//calculate the average  distance of all rovers
//###############################
const totaldistance = rovers.reduce((sum, rover) => sum + rover.distance, 0);
const average1 =totaldistance/rovers.length;
const averageDistance=document.getElementById("distance-today");
averageDistance.textContent = Math.round(average1) + " km" ;


//###############################
//calculate the Alert Count of all rovers
//###############################
const alertCount = rovers.reduce((count, rover) => {
return count+
    (rover.battery<20?1:0)+
    (rover.temperature>30?1:0)+
    (rover.distance>100?1:0);

},0);
const alertcount=document.getElementById("alert-count");
alertcount.textContent= alertCount;




}
 
updateRoverTable();
