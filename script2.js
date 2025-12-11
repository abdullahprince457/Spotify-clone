console.log("spotify")

let songIndex = 1
let audioElement = new Audio('songs/1.MP3')
let masterPlay = document.getElementById('masterPlay')
let myProgressBar = document.getElementById('myProgressBar')
let gif = document.getElementById('gif')
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItems'));

let songs = [
    {songName: "Pal Pal | tailwinder", filePath: "songs/1.MP3", coverPath: "cover/1.jpg"},
    {songName: "BoyFriend | Karan Aujla", filePath: "songs/2.MP3", coverPath: "cover/2.PNG"},
    {songName: "Chal Diye Tm Kahan | Kabhi mai Kabhi Tum", filePath: "songs/3.MP3", coverPath: "cover/3.PNG"},
    {songName: "Diwaniyan | Mashup", filePath: "songs/4.MP3", coverPath: "cover/4.PNG"},
    {songName: "BoyFriend | Karan Aujla", filePath: "songs/5.MP3", coverPath: "cover/5.PNG"},
    {songName: "Bedrdya | Tu Jhooti Mai Mkaar", filePath: "songs/6.MP3", coverPath: "cover/6.PNG"},
    {songName: "Ve Haniyan | Beautiful Songs", filePath: "songs/7.MP3", coverPath: "cover/7.PNG"},
    {songName: "Pal Pal | tailwinder", filePath: "songs/8.MP3", coverPath: "cover/8.jpg"},
]

songItems.forEach((element , i) => {
    element.getElementsByTagName("img")[0].src = songs[i].coverPath
    element.getElementsByClassName("SongsName")[0].innerText = songs[i].songName;

})
masterPlay.addEventListener('click' , ()=>{
    if(audioElement.paused || audioElement.currentTime <=0){
        audioElement.play();
        masterPlay.classList.remove('fa-play')
        masterPlay.classList.add('fa-pause')
        gif.style.opacity = 1
    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-pause')
        masterPlay.classList.add('fa-play')
        gif.style.opacity = 0 
    }
})
audioElement.addEventListener('timeupdate' , () =>{
    console.log('timeupdate')
    progress = parseInt((audioElement.currentTime/audioElement.duration)*100)
    console.log(progress)
    myProgressBar.value = progress
})
myProgressBar.addEventListener('change', ()=>{
    audioElement.currentTime = myProgressBar.value *audioElement.duration/100;
})

const makeAllPlays = ()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{   
        element.classList.remove('fa-pause')
        element.classList.add('fa-play')
})
}
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.addEventListener('click', (e)=>{
        makeAllPlays();
        songIndex = parseInt(e.target.id)
        e.target.classList.remove('fa-play')
        e.target.classList.add('fa-pause')
        audioElement.src = `songs/${songIndex}.MP3`
        masterSongName.innerText  = songs[songIndex].songName;
        audioElement.currentTime = 0 ;
        audioElement.play()
        masterPlay.classList.remove('fa-play')
        masterPlay.classList.add('fa-pause')
    })
}) 

document.getElementById('next').addEventListener('click', ()=>{
    if(songIndex >= 8){
        songIndex = 1
    }
    else{
        songIndex ++;
    }
    audioElement.src = `songs/${songIndex}.MP3`
    masterSongName.innerText  = songs[songIndex].songName;
    audioElement.currentTime = 0 ;
    audioElement.play()
    masterPlay.classList.remove('fa-play')
    masterPlay.classList.add('fa-pause')
})

document.getElementById('previous').addEventListener('click', ()=>{
    if(songIndex <= 1){
        songIndex = 8
    }
    else{
        songIndex--;
    }
    audioElement.src = `songs/${songIndex}.MP3`   
    masterSongName.innerText  = songs[songIndex].songName;
    audioElement.currentTime = 0 ;
    audioElement.play();
    masterPlay.classList.remove('fa-play')
    masterPlay.classList.add('fa-pause')
})