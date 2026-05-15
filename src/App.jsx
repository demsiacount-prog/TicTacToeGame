
import { useState, useEffect, useRef } from 'react'
import Player from './components/Player';
import { musics } from './song'
import './index.css'
import SongList from './components/SongList';

function App() {
  const [songs, setSongs] = useState(musics);
  const [currentSong, setCurrentSong] = useState(songs[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

useEffect(()=>{
  if(isPlaying===true){ audioRef.current.play()
  setIsPlaying(true)}

},[currentSong])
  function handlePlay() {
    audioRef.current.play()
    setIsPlaying(true)
  }

  function handlePause() {
    audioRef.current.pause()
    setIsPlaying(false)
  }

  function handleForward() {
    let id = currentSong.id - 1
    setCurrentSong(songs[(id + 1) % songs.length])

    
  }
  function handleBackward() {
    let id = currentSong.id - 1

    if(id!==0)setCurrentSong(songs[(id - 1) % songs.length])
    else{
  id=songs.length-1 
  setCurrentSong(songs[id])
  
  }
  }
  function handleTimeUpdate(){
    setCurrentTime(audioRef.current.currentTime)
  }
  function handleLoadedMetadata(){
    setDuration(audioRef.current.duration)
  }
  function handleSeek(event){
    setCurrentTime(event.target.value)
    audioRef.current.currentTime = event.target.value

  }
  function formatTime(time){
        let duree = `${Math.floor(time/60)}:${String(Math.floor(time%60)).padStart(2,'0')}`
        return duree


  }
  function handleSongClick(song){
    setCurrentSong(song)

  }




  return (
    <div className='h-screen overflow-x-hidden' >
      <SongList songs={songs} currentSong={currentSong} onSongClick={handleSongClick}></SongList>
      
      
      <div className='flex flex-col fixed w-screen bottom-3 h-20 p-3'>
      <Player currentSong={currentSong} isPlaying={isPlaying} onBackward={handleBackward} onForward={handleForward} onPause={handlePause} onPlay={handlePlay} onTimeUpdate={handleTimeUpdate} currentTime={currentTime} duration={duration} durationLabel={formatTime(duration)} onSeek={handleSeek} currentTimeLabel={formatTime(currentTime)}></Player>
      <audio ref={audioRef} src={currentSong.src}  onTimeUpdate={handleTimeUpdate}  onLoadedMetadata={handleLoadedMetadata} onEnded={handleForward}> </audio>
      </div>


    </div>
  )
}

export default App
