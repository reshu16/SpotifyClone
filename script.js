console.log("Welcome to Spotify");
let songIndex=0;
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif= document.getElementById('gif');
let masterSongName= document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));
let songs=[
    { songName: "Iktara", filePath:"songs/iktara.mp3", coverPath:"iktara.jpeg"},
     { songName: "Beetein Lamahein", filePath:"songs/Beete Lamhein.M4A", coverPath:"beetein.jpg"},
      { songName: "deva deva", filePath:"songs/Deva Deva.M4A", coverPath:"deva.jpg"},
       { songName: "Galliyan", filePath:"songs/Galliyan.M4A", coverPath:"galiyan.jpg"},
        { songName: "Tera Yaar Hoon Main", filePath:"songs/Tera Yaar.M4A", coverPath:"tera.jpg"},
         { songName: "yaadon ke jharakhon se", filePath:"songs/Yaadon_Ke_Jharokhon_Se_Vanvaas_Nana_P,_Utkarsh_S,_Simratt_K_Mithoon.mp3", coverPath:"yado.jpg"},
]
songItems.forEach((element,i)=>{
    // console.log(element,i);
    element.getElementsByTagName("img")[0].src= songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText=songs[i].songName;
})
let audioElement= new Audio('iktara.mp3');

masterPlay.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
         masterPlay.classList.add('fa-circle-pause');
         gif.style.opacity=1;
    }
    else{
         audioElement.pause();
        masterPlay.classList.remove('fa-circle-pause');
         masterPlay.classList.add('fa-circle-play');
         gif.style.opacity=0;
    }
})
audioElement.addEventListener('timeupdate',()=>{
    
    // update seek bar
    progress= parseInt((audioElement.currentTime/audioElement.duration)*100);
  
    myProgressBar.value=progress;
})
myProgressBar.addEventListener('change',()=>{
    audioElement.currentTime = myProgressBar.value * audioElement.duration/100;
})
const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-circle-pause');
        element.classList.add('fa-circle-play');
    });
}

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.addEventListener('click', (e) => {
        makeAllPlays();
        songIndex=parseInt(e.target.id);
       e.target.classList.remove('fa-circle-play');
        e.target.classList.add('fa-circle-pause');
       audioElement.src = songs[songIndex].filePath;
         masterSongName.innerText=songs[songIndex].songName;
        audioElement.play();
        audioElement.currentTime=0;
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
        gif.style.opacity=1;
    });
});
document.getElementById('next').addEventListener('click',()=>{
    if(songIndex>=songs.length-1){
        songIndex=0;
    }
    else{
        songIndex +=1;
    }
    audioElement.src = songs[songIndex].filePath;
         masterSongName.innerText=songs[songIndex].songName;
        audioElement.play();
        audioElement.currentTime=0;
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
})
document.getElementById('previous').addEventListener('click',()=>{
    if(songIndex<=0){
        songIndex=0;
    }
    else{
        songIndex -=1;
    }
    audioElement.src = songs[songIndex].filePath;
        masterSongName.innerText=songs[songIndex].songName;
        audioElement.play();
        audioElement.currentTime=0;
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
})