export default function SongInfo({titre,artiste,cover,style,onClick}){
    return(
        <div className='w-full flex shadow-2xs px-10 cursor-pointer hover:bg-gray-50 ' style={style} onClick={onClick}>
           <div><img src={cover} alt="" className='my-2 h-20  w-20 rounded-4xl' /></div> 
           <div className="grow flex flex-col gap-2 mx-5"><h1 className="text-xl">{artiste}</h1>
        <p className=" text-gray-500">{titre}</p></div>
        
        
       


        
        </div>
    )
}