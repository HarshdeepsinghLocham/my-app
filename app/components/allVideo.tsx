import React from 'react'

async function GetAllVideo() {
    const res = await fetch('/api/video', {
        method: 'GET',
        cache: 'no-store'
    });
    const videos = await res.json();


    return (
        <div className='container mx-auto p-4'>

            <div className='videos grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                {videos.map((video: any) => (
                    <div key={video.id} className='video-item'>
                        <h2>{video.title}</h2>
                        <video src={video.videoUrl} controls />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default GetAllVideo