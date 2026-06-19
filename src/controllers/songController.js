import fs from 'fs';



//GET Method: Read the data and return a json wiuth the registered songs.
export const getSongs = (req, res) => {

    const data = fs.readFileSync("./src/API/repertoire.json", "utf-8");
    const songs = JSON.parse(data);

    return res.json(songs);

}



//POST method: Receive the informations of a song and add it to the repertoire.
export const postSongs = (req, res) => {

    const newSong = req.body;

    if( !newSong.titulo || !newSong.artista || !newSong.tono){
        return res.status(400).json({
            mensaje: "All fields are required"
        });
    }

    
    const dataSongs = JSON.parse(fs.readFileSync("./src/API/repertoire.json", "utf-8"));
    
    const idExist = dataSongs.find((song) => song.id == newSong.id);
    
    if (idExist) {return res.status(400).json({
                            message: "Song ID already exists",
                        });
    }
    
    const songExist = dataSongs.find(
        (song) => (
            song.titulo === newSong.titulo &&
            song.artista === newSong.artista &&
            song.tone === newSong.tono
        ))
        

        if(songExist){return res.status(400).json({
                                mensaje: "User already exist, Try with other email"
                            })
        }

    dataSongs.push(newSong);

    fs.writeFileSync("./src/API/repertoire.json", JSON.stringify(dataSongs, null, 2))

    return res.status(201).json({
        message: "Song created successfully",
        song: newSong
    });

}



//PUT Method:Receive data of a song we want to modify and update it manipulating the local JSON file.
export const updateSong = (req, res) => {
    const { id } = req.params;
    const updateSong = req.body;

    const songs = JSON.parse(fs.readFileSync("./src/API/repertoire.json", "utf-8"))
    const index = songs.findIndex(s => s.id == id);

    if (index === -1) {return res.status(404).json({
                                message: "Song not found"
                            });
    }

    songs[index] = updateSong;

    fs.writeFileSync("./src/API/repertoire.json", JSON.stringify(songs, null, 2))

    return res.status(200).json({
        message: "Song updated successfully",
    });

}



//DELETE Method: Receive for queryString the id of the song and delete it from the repertoire.
export const deleteSong = (req, res) => {

    const { id } = req.params;
    const songs = JSON.parse(fs.readFileSync("./src/API/repertoire.json", "utf-8"));

    const index = songs.findIndex(s => s.id == id)

    if (index === -1) {return res.status(404).json({
                                message: "Song not found"
                            });
    }

    songs.splice(index, 1);

    fs.writeFileSync("./src/API/repertoire.json", JSON.stringify(songs, null, 2));

    return res.status(200).json({
        message: "Song deleted successfully",
    });


}