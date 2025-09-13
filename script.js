const sounds = ['applause', 'boo', 'gasp', 'tada', 'victory', 'wrong']

//generate a button for each sound in the array
sounds.forEach(sound => {
  const btn = document.createElement('button') //create element of specific type
  btn.classList.add('btn') //add class btn to each generated button

  btn.innerText = sound // set innerText to sound itself, element in array

  btn.addEventListener('click', ()=> {
    stopSongs() //stops every song

    document.getElementById(sound).play() //play clicked audio 
  })

  //get buttons div by id and append each button
  document.getElementById('buttons').appendChild(btn) //adds a node to the end of the list of children of a specified parent node
})


function stopSongs() {
  sounds.forEach(sound => {
    const song = document.getElementById(sound)

    song.pause() //pause every song with forEach method
    song.currentTime = 0 //set current running time of each song to zero
  })
}
