import { FaPlay, FaPause, FaStepForward, FaStepBackward } from 'react-icons/fa'

export default function Player({ currentSong, isPlaying, onPause, onPlay, onForward, onBackward, currentTime, currentTimeLabel, duration, durationLabel, onSeek }) {
  
  const btnStyle = "text-xl cursor-pointer text-white hover:text-indigo-300 transition-colors"
  const progress = duration ? (currentTime / duration) * 100 : 0

  return (
    <div className='fixed bottom-2 w-screen bg-gray-700 shadow-lg px-6 py-3 flex flex-col gap-2'>
      
      <div className='flex items-center justify-between'>
        
        <div className="flex items-center gap-3 w-1/3">
          <img src={currentSong.cover} className="h-10 w-10 rounded-full" />
          <div>
            <p className="font-bold text-sm text-white">{currentSong.artiste}</p>
            <p className="text-xs text-gray-400">{currentSong.titre}</p>
          </div>
        </div>

        <div className='flex gap-6 items-center justify-center w-1/3'>
          <FaStepBackward onClick={onBackward} className={btnStyle} />
          {isPlaying 
            ? <FaPause onClick={onPause} className="text-2xl cursor-pointer text-white hover:text-indigo-300 transition-colors" />
            : <FaPlay onClick={onPlay} className="text-2xl cursor-pointer text-white hover:text-indigo-300 transition-colors" />
          }
          <FaStepForward onClick={onForward} className={btnStyle} />
        </div>

        <div className='w-1/3'></div>
      </div>

      <div className='flex items-center gap-3 w-full'>
        <span className='text-xs text-gray-400 w-8 text-right'>{currentTimeLabel}</span>
        <input 
          type="range" 
          min={0} max={duration} value={currentTime} 
          onChange={onSeek} 
          className='flex-1'
          style={{
            background: `linear-gradient(to right, white ${progress}%, rgba(255,255,255,0.2) ${progress}%)`
          }}
        />
        <span className='text-xs text-gray-400 w-8'>{durationLabel}</span>
      </div>

    </div>
  )
}