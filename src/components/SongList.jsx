    import SongInfo from "./SongInfo"
   
    
    

    
    export default function SongList({songs,currentSong,onSongClick}){
      const styleActif = {
  boxShadow: "0px 0px 50px rgba(36, 35, 35, 0.294)",
  backgroundColor: "#f3f4f6",
  borderLeft: '4px solid #6366f1'
}
        return (<>
         {songs.map((song) => (
        <SongInfo
          key={song.id}
          {...song}
          onClick={() => onSongClick(song)}   
          style={song.id === currentSong.id ? styleActif : {}}
        />
      ))}
        </>)
    }