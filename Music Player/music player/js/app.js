/* ============================================
   VibeX - MUSIC PLAYER APPLICATION
   ============================================ */

const NOTE_FREQ = {
  C3:130.81,Cs3:138.59,D3:146.83,Ds3:155.56,E3:164.81,F3:174.61,Fs3:185.00,G3:196.00,Gs3:207.65,A3:220.00,As3:233.08,B3:246.94,
  C4:261.63,Cs4:277.18,D4:293.66,Ds4:311.13,E4:329.63,F4:349.23,Fs4:369.99,G4:392.00,Gs4:415.30,A4:440.00,As4:466.16,B4:493.88,
  C5:523.25,Cs5:554.37,D5:587.33,Ds5:622.25,E5:659.25,F5:698.46,Fs5:739.99,G5:783.99,Gs5:830.61,A5:880.00,As5:932.33,B5:987.77,
  C6:1046.50
};

function p(notes) { return notes.map(n => typeof n === 'string' ? NOTE_FREQ[n] || 440 : n); }

const SONGS = [
  { id:1, title:"Midnight Dreams", artist:"Luna Nova", album:"Celestial", duration:180, bpm:118, waveform:'sine', genre:"Electronic",
    cover:grad("141e30","243b55"),
    notes:p(["C4","E4","G4","A4","C5","B4","A4","G4","E4","D4","C4","D4","E4","G4","A4","G4",
             "E4","G4","A4","C5","D5","C5","A4","G4","E4","C4","D4","E4","G4","A4","G4","E4",
             "A4","C5","E5","D5","C5","A4","G4","E4","C4","D4","E4","G4","A4","C5","B4","G4",
             "C4","E4","G4","A4","C5","E5","D5","C5","A4","G4","E4","C4","D4","E4","G4","A4"]),
    lyrics:`Drifting through the midnight air\nShadows dancing everywhere\nWhispers of a distant dream\nNothing's ever what it seems\n\nStars above are shining bright\nGuiding us through endless night\nFeel the rhythm, feel the sound\nIn this moment we are found\n\nChorus:\nMidnight dreams, carry me away\nTo a place where night meets day\nMidnight dreams, set my spirit free\nIn your sweet melody` },
  { id:2, title:"Ocean Waves", artist:"Coral Blue", album:"Deep Blue", duration:196, bpm:90, waveform:'triangle', genre:"Ambient",
    cover:grad("0072ff","00c6ff"),
    notes:p(["C4","C4","G3","G3","A3","A3","F3","F3","C4","C4","G3","G3","A3","A3","F3","F3",
             "E3","E3","C4","C4","D4","D4","G3","G3","F3","F3","A3","A3","G3","G3","C4","C4",
             "C4","A3","G3","F3","E3","F3","G3","A3","C4","A3","G3","F3","E3","F3","G3","E3"]),
    lyrics:`Waves are crashing on the shore\nI don't need nothing more\nOcean breeze upon my face\nThis is my happy place\n\nSeagulls calling from above\nNature's symphony of love\nSand between my toes so fine\nEverything is in divine\n\nChorus:\nOcean waves, wash away my fears\nOcean waves, dry my tears\nLet me drift upon the tide\nWith you here by my side` },
  { id:3, title:"Sunset Boulevard", artist:"The Golden Hour", album:"Golden", duration:172, bpm:128, waveform:'triangle', genre:"Pop",
    cover:grad("f12711","f5af19"),
    notes:p(["C4","E4","G4","A4","G4","E4","D4","C4","C4","E4","G4","A4","G4","E4","D4","C4",
             "G3","B3","D4","E4","D4","B3","A3","G3","C4","E4","G4","A4","C5","B4","A4","G4",
             "E4","G4","A4","C5","D5","C5","A4","G4","E4","G4","A4","G4","E4","D4","C4","E4"]),
    lyrics:`Golden hour paints the sky\nColors dancing in your eyes\nCity lights begin to glow\nAs the sun is sinking low\n\nWalking down this boulevard\nEvery moment hits me hard\nNeon signs and passing cars\nWe can reach the highest stars\n\nChorus:\nSunset boulevard, take my hand\nIn this moment we will stand\nSunset boulevard, hold on tight\nEverything will be alright` },
  { id:4, title:"Electric Pulse", artist:"Volt", album:"Current", duration:188, bpm:140, waveform:'sawtooth', genre:"Electronic",
    cover:grad("8E2DE2","4A00E0"),
    notes:p(["C4","C4","G4","G4","A4","A4","F4","F4","C4","C4","G4","G4","A4","A4","F4","F4",
             "D4","D4","A4","A4","B4","B4","G4","G4","E4","E4","C5","C5","D5","D5","G4","G4",
             "C4","E4","G4","C5","E5","C5","G4","E4","C4","E4","G4","C5","E5","C5","G4","E4",
             "D4","F4","A4","D5","F5","D5","A4","F4","C4","E4","G4","C5","E5","C5","G4","E4"]),
    lyrics:`Electric pulse running through my veins\nA current that nothing could contain\nFeel the energy, feel the spark\nLighting up the endless dark\n\nBass is pumping, heart is racing\nEvery moment we'll be chasing\nNeon lights and midnight scenes\nLiving out our wildest dreams\n\nChorus:\nElectric pulse, feel the beat\nMoving our bodies through the heat\nElectric pulse, set us free\nYou and me eternally` },
  { id:5, title:"Starlight Serenade", artist:"Cosmic Harmony", album:"Astral", duration:202, bpm:100, waveform:'sine', genre:"Classical",
    cover:grad("0f0c29","302b63","24243e"),
    notes:p(["C4","E4","G4","C5","E5","C5","G4","E4","C4","E4","G4","C5","E5","C5","G4","E4",
             "D4","F4","A4","D5","F5","D5","A4","F4","E4","G4","B4","E5","G5","E5","B4","G4",
             "F4","A4","C5","F5","A5","F5","C5","A4","G4","B4","D5","G5","B5","G5","D5","B4",
             "C4","E4","G4","C5","E5","C5","G4","E4","C4","E4","G4","C5","E5","C5","G4","E4"]),
    lyrics:`Starlight shimmer on the lake\nEvery breath I take\nMusic floating through the air\nNothing can compare\n\nViolins and cellos play\nChasing night away\nMelodies so sweet and pure\nOf this love so sure\n\nChorus:\nStarlight serenade, sing to me\nA symphony of eternity\nStarlight serenade, hear my song\nAll night long` },
  { id:6, title:"Summer Heat", artist:"Tropica", album:"Island Vibes", duration:165, bpm:132, waveform:'triangle', genre:"Pop",
    cover:grad("f7971e","ffd200"),
    notes:p(["C4","E4","G4","A4","A4","G4","E4","C4","C4","E4","G4","A4","A4","G4","E4","C4",
             "D4","F4","A4","B4","B4","A4","F4","D4","E4","G4","B4","C5","C5","B4","G4","E4",
             "C4","D4","E4","G4","A4","C5","A4","G4","E4","D4","C4","D4","E4","G4","A4","G4",
             "C4","E4","G4","A4","G4","E4","C4","D4","E4","F4","G4","A4","G4","F4","E4","D4"]),
    lyrics:`Sun is blazing, temperature is rising\nSummer heat got us improvising\nPalm trees swaying in the breeze\nLife is good and we're at ease\n\nBeach towels and coconut oil\nLiving life without the toil\nWaves are warm and sky is blue\nEvery moment feels so new\n\nChorus:\nSummer heat, feel the fire\nTaking all of our desire\nSummer heat, dance with me\nUnderneath the palm tree` },
  { id:7, title:"Neon Nights", artist:"Cyber Punk", album:"Digital", duration:210, bpm:145, waveform:'sawtooth', genre:"Electronic",
    cover:grad("fc00ff","00dbde"),
    notes:p(["F4","F4","C5","C5","Ds5","Ds5","As4","As4","F4","F4","C5","C5","Ds5","Ds5","As4","As4",
             "G4","G4","D5","D5","F5","F5","C5","C5","Gs4","Gs4","Ds5","Ds5","F5","F5","C5","C5",
             "F4","A4","C5","F5","A5","F5","C5","A4","F4","A4","C5","F5","A5","F5","C5","A4",
             "Ds4","G4","As4","Ds5","G5","Ds5","As4","G4","F4","A4","C5","F5","A5","F5","C5","A4"]),
    lyrics:`Neon lights reflecting on the street\nDigital heartbeat, synthetic beat\nCity never sleeps tonight\nBathed in purple, pink, and white\n\nCyber dreams and electric streams\nLiving in the in-between\nHolograms and laser beams\nNothing is as real as it seems\n\nChorus:\nNeon nights, burning bright\nIn the city's pulsing light\nNeon nights, take control\nBody, mind, and soul` },
  { id:8, title:"Morning Dew", artist:"Dawn Chorus", album:"First Light", duration:174, bpm:85, waveform:'sine', genre:"Ambient",
    cover:grad("134e5e","71b280"),
    notes:p(["C4","E4","G4","C5","E5","C5","G4","E4","C4","E4","G4","C5","E5","C5","G4","E4",
             "G3","B3","D4","G4","B4","G4","D4","B3","A3","C4","E4","A4","C5","A4","E4","C4",
             "F3","A3","C4","F4","A4","F4","C4","A3","C4","E4","G4","C5","E5","C5","G4","E4",
             "C4","D4","E4","G4","A4","C5","A4","G4","E4","D4","C4","D4","E4","G4","A4","G4"]),
    lyrics:`Morning dew upon the grass\nWatching all the moments pass\nSunlight creeping through the trees\nGentle and unhurried breeze\n\nBirds are singing soft and low\nNature puts on quite a show\nEverything is fresh and new\nIn this morning's gentle hue\n\nChorus:\nMorning dew, diamonds bright\nCatching the first rays of light\nMorning dew, wash me clean\nIn this tranquil, peaceful scene` },
  { id:9, title:"Urban Rhythm", artist:"City Beats", album:"Metro", duration:185, bpm:125, waveform:'square', genre:"Hip-Hop",
    cover:grad("232526","414345"),
    notes:p(["C4","C4","E4","E4","G4","G4","A4","A4","C4","C4","E4","E4","G4","G4","A4","A4",
             "D4","D4","F4","F4","A4","A4","B4","B4","D4","D4","F4","F4","A4","A4","B4","B4",
             "C4","G3","A3","E3","F3","C4","D4","A3","C4","G3","A3","E3","F3","C4","D4","G3",
             "C4","C4","C4","G3","A3","A3","A3","E3","F3","F3","F3","C4","G3","G3","G3","D3"]),
    lyrics:`City streets are calling me\nConcrete jungle wild and free\nTaxi horns and subway sounds\nHeartbeat of the underground\n\nWalking fast through crowded streets\nEvery person that I meet\nGot a story, got a dream\nLiving in this urban stream\n\nChorus:\nUrban rhythm, city beat\nMoving to the inner street\nUrban rhythm, hear the sound\nIn this town we stand our ground` },
  { id:10, title:"Whisper Wind", artist:"Ethereal", album:"Aether", duration:200, bpm:95, waveform:'sine', genre:"Ambient",
    cover:grad("1f4037","99f2c8"),
    notes:p(["C4","C4","C4","C4","G3","G3","G3","G3","A3","A3","A3","A3","F3","F3","F3","F3",
             "C4","C4","C4","C4","G3","G3","G3","G3","A3","A3","A3","A3","F3","F3","F3","F3",
             "A3","A3","C4","C4","E4","E4","A4","A4","G3","G3","B3","B3","D4","D4","G4","G4",
             "C4","E4","G4","C5","G4","E4","C4","E4","G4","C5","E5","C5","G4","E4","C4","G3"]),
    lyrics:`Whisper wind across the plain\nCarrying the summer rain\nSoft and gentle, wild and free\nNature's own sweet melody\n\nLeaves are rustling in the trees\nDancing lightly in the breeze\nMountains echo in the night\nEverything will be alright\n\nChorus:\nWhisper wind, tell me tales\nOf distant hills and hidden dales\nWhisper wind, sing your song\nAll night long` },
  { id:11, title:"Firelight", artist:"Ember & Ash", album:"Campfire", duration:178, bpm:108, waveform:'triangle', genre:"Folk",
    cover:grad("dc2424","4a569d"),
    notes:p(["C4","C4","E4","E4","G4","G4","A4","A4","A4","G4","E4","G4","A4","C5","A4","G4",
             "C4","C4","E4","E4","G4","G4","A4","A4","A4","G4","E4","D4","C4","D4","E4","C4",
             "G3","G3","B3","B3","D4","D4","E4","E4","E4","D4","B3","D4","E4","G4","E4","D4",
             "C4","E4","G4","A4","G4","E4","C4","D4","C4","D4","E4","G4","A4","G4","E4","C4"]),
    lyrics:`Fire burning bright tonight\nCasting shadows, golden light\nStories told in voices low\nAs the embers softly glow\n\nAcoustic strings and harmony\nSimple songs of you and me\nUnderneath the starry sky\nAll our worries drift on by\n\nChorus:\nFirelight, keep burning strong\nAll through the night so long\nFirelight, warm my soul\nMake our broken spirits whole` },
  { id:12, title:"Cosmic Dance", artist:"Galaxy Project", album:"Universe", duration:215, bpm:135, waveform:'sawtooth', genre:"Electronic",
    cover:grad("1a2a6c","b21f1f","fdbb2d"),
    notes:p(["C4","E4","G4","C5","E5","G5","E5","C5","G4","E4","C4","E4","G4","C5","E5","C5",
             "D4","F4","A4","D5","F5","A5","F5","D5","A4","F4","D4","F4","A4","D5","F5","D5",
             "E4","G4","B4","E5","G5","B5","G5","E5","B4","G4","E4","G4","B4","E5","G5","E5",
             "C4","E4","G4","C5","E5","G5","E5","C5","C5","A4","F4","D4","G4","E4","C4","G3"]),
    lyrics:`In the vastness of the night\nPlanets dancing in the light\nGalaxies spin round and round\nIn this cosmos we are found\n\nStardust falling from the sky\nWonders passing us right by\nEvery star a distant sun\nOur journey has just begun\n\nChorus:\nCosmic dance, spin me around\nThrough the universe unbound\nCosmic dance, take me high\nFloating through the endless sky` },
  { id:13, title:"Blue Monday", artist:"Indigo Soul", album:"Moods", duration:192, bpm:110, waveform:'triangle', genre:"R&B",
    cover:grad("314755","26a0da"),
    notes:p(["C4","E4","G4","B4","C5","B4","G4","E4","C4","E4","G4","B4","C5","B4","G4","E4",
             "D4","F4","A4","C5","D5","C5","A4","F4","D4","F4","A4","C5","D5","C5","A4","F4",
             "E4","G4","B4","D5","E5","D5","B4","G4","E4","G4","B4","D5","E5","D5","B4","G4",
             "F4","A4","C5","E5","F5","E5","C5","A4","C4","E4","G4","B4","C5","B4","G4","E4"]),
    lyrics:`Blue Monday, feeling low\nGot nowhere to go\nRain is falling on the pane\nEchoing my silent pain\n\nBut then I hear your voice so sweet\nMaking my whole life complete\nColors paint the sky again\nSunshine follows all the rain\n\nChorus:\nBlue Monday, fade away\nBring me to a brighter day\nBlue Monday, hold me tight\nEverything will be alright` },
  { id:14, title:"Mountain High", artist:"The Peaks", album:"Summit", duration:186, bpm:115, waveform:'sawtooth', genre:"Rock",
    cover:grad("373b44","4286f4"),
    notes:p(["C4","C4","E4","E4","G4","G4","C5","C5","E5","E5","C5","C5","G4","G4","E4","E4",
             "D4","D4","F4","F4","A4","A4","D5","D5","F5","F5","D5","D5","A4","A4","F4","F4",
             "E4","E4","G4","G4","B4","B4","E5","E5","G5","G5","E5","E5","B4","B4","G4","G4",
             "C4","E4","G4","C5","E5","C5","G4","E4","C5","G4","E4","C4","D4","E4","G4","C5"]),
    lyrics:`Climbing high above the clouds\nLeaving behind the city crowds\nMountain peaks against the sky\nFreedom soaring, you and I\n\nEvery step is worth the climb\nLeaving all our fears behind\nAt the summit we will stand\nReaching out to touch the land\n\nChorus:\nMountain high, take me there\nBreathing in the mountain air\nMountain high, set me free\nWhere the eagle flies and spirits agree` },
  { id:15, title:"Velvet Night", artist:"Satin Dreams", album:"Luxury", duration:198, bpm:105, waveform:'sine', genre:"Jazz",
    cover:grad("1d4350","a43931"),
    notes:p(["C4","E4","G4","C5","E5","C5","G4","E4","D4","F4","A4","D5","F5","D5","A4","F4",
             "E4","G4","B4","E5","G5","E5","B4","G4","F4","A4","C5","F5","A5","F5","C5","A4",
             "G4","B4","D5","G5","B5","G5","D5","B4","C4","E4","G4","C5","E5","C5","G4","E4",
             "C4","D4","E4","F4","G4","A4","B4","C5","C5","B4","A4","G4","F4","E4","D4","C4"]),
    lyrics:`Velvet night wrap me tight\nIn your arms till morning light\nPiano keys in minor swing\nHear the sweet song that we sing\n\nCandlelight and vintage wine\nEvery moment is divine\nJazz notes floating through the air\nNothing else can compare\n\nChorus:\nVelvet night, hold me close\nIn this moment we repose\nVelvet night, soft and deep\nPromises that we will keep` },
  { id:16, title:"Solar Flare", artist:"Sunstorm", album:"Radiance", duration:188, bpm:138, waveform:'sawtooth', genre:"Electronic",
    cover:grad("f12711","f5af19","f7971e"),
    notes:p(["C4","C4","G4","G4","A4","A4","F4","F4","C5","C5","G4","G4","A4","A4","F4","F4",
             "D4","D4","A4","A4","B4","B4","G4","G4","D5","D5","A4","A4","B4","B4","G4","G4",
             "C4","E4","G4","C5","E5","G5","E5","C5","C4","E4","G4","C5","E5","G5","E5","C5",
             "D4","F4","A4","D5","F5","A5","F5","D5","C4","E4","G4","C5","E5","G5","E5","C5"]),
    lyrics:`Burning bright across the sky\nSolar flare, you catch my eye\nRays of light and waves of heat\nMaking everything complete\n\nEnergy that flows through me\nSetting all my spirit free\nWarmth that penetrates the soul\nMaking broken spirits whole\n\nChorus:\nSolar flare, burn so bright\nLighting up the darkest night\nSolar flare, feel the glow\nSetting our hearts aglow` },
  { id:17, title:"Raindrop Sonata", artist:"Piano Dreams", album:"Classics", duration:220, bpm:80, waveform:'sine', genre:"Classical",
    cover:grad("232526","414345"),
    notes:p(["C4","D4","E4","F4","G4","A4","B4","C5","C5","B4","A4","G4","F4","E4","D4","C4",
             "G3","A3","B3","C4","D4","E4","F4","G4","G4","F4","E4","D4","C4","B3","A3","G3",
             "C4","E4","G4","C5","E5","C5","G4","E4","C4","E4","G4","C5","E5","C5","G4","E4",
             "F4","A4","C5","F5","A5","F5","C5","A4","E4","G4","B4","E5","G5","E5","B4","G4",
             "C4","E4","G4","C5","E5","G5","C6","G5","E5","C5","G4","E4","C4","E4","G4","C5",
             "D4","F4","A4","D5","F5","A5","F5","D5","C4","E4","G4","C5","E5","C5","G4","E4"]),
    lyrics:`Raindrops falling on the pane\nPlaying out a sweet refrain\nNature's music soft and clear\nWashing away every fear\n\nPiano keys in perfect time\nMelody so sublime\nEach note a drop of liquid grace\nFalling gently into place\n\nChorus:\nRaindrop sonata, play for me\nA symphony of tranquility\nRaindrop sonata, hear the sound\nAs the rain falls all around` },
  { id:18, title:"Tropic Breeze", artist:"Island Sound", album:"Paradise", duration:170, bpm:122, waveform:'triangle', genre:"Pop",
    cover:grad("02aab0","00cdac"),
    notes:p(["C4","E4","G4","A4","C5","A4","G4","E4","C4","E4","G4","A4","C5","A4","G4","E4",
             "G3","B3","D4","E4","G4","E4","D4","B3","G3","B3","D4","E4","G4","E4","D4","B3",
             "A3","C4","E4","A4","C5","A4","E4","C4","F3","A3","C4","F4","A4","F4","C4","A3",
             "C4","E4","G4","C5","E5","C5","G4","E4","D4","F4","A4","D5","A4","F4","D4","C4"]),
    lyrics:`Tropic breeze upon my skin\nLet the good times all begin\nIsland rhythms fill the air\nNo more worry, no more care\n\nHammock swinging in the shade\nLemonade and dreams are made\nSand beneath my naked feet\nLife is simple, life is sweet\n\nChorus:\nTropic breeze, carry me\nTo an island by the sea\nTropic breeze, set me free\nLiving life so carefree` },
  { id:19, title:"Shadow Dance", artist:"Dark Light", album:"Contrast", duration:195, bpm:130, waveform:'square', genre:"Electronic",
    cover:grad("0b0b0b","3a3a52"),
    notes:p(["C4","C4","Ds4","Ds4","F4","F4","G4","G4","C5","C5","Ds5","Ds5","F5","F5","G5","G5",
             "G3","G3","B3","B3","D4","D4","F4","F4","G4","G4","B4","B4","D5","D5","F5","F5",
             "C4","Ds4","F4","G4","Gs4","G4","F4","Ds4","C4","Ds4","F4","G4","Gs4","G4","F4","Ds4",
             "F4","F4","G4","G4","Gs4","Gs4","As4","As4","C5","C5","Ds5","Ds5","F5","F5","G5","G5"]),
    lyrics:`In the shadows we will move\nIn the darkness we will groove\nSilhouettes against the wall\nDancing as the night time falls\n\nMystery in every glance\nTaking hold of every chance\nMoonlight guides our way tonight\nIn the shadows, out of sight\n\nChorus:\nShadow dance, move with me\nIn the dark where we are free\nShadow dance, hold me tight\nIn the stillness of the night` },
  { id:20, title:"Golden Slumber", artist:"Sleep Well", album:"Dreamscape", duration:210, bpm:70, waveform:'sine', genre:"Ambient",
    cover:grad("1a1a2e","16213e","0f3460"),
    notes:p(["C4","C4","G3","G3","A3","A3","E3","E3","F3","F3","C4","C4","D4","D4","G3","G3",
             "C4","E4","G4","C5","G4","E4","C4","G3","C4","E4","G4","C5","G4","E4","C4","G3",
             "A3","C4","E4","A4","E4","C4","A3","E3","F3","A3","C4","F4","C4","A3","F3","C4",
             "C4","E4","G4","C5","E5","C5","G4","E4","C4","G4","E4","C4","G3","E3","C3","G2"]),
    lyrics:`Golden slumber, close your eyes\nDrift away to paradise\nStars are twinkling up above\nWrapped in blanketed love\n\nMoonbeams dancing on the floor\nPeaceful feelings, nothing more\nLet your worries fade away\nAt the closing of the day\n\nChorus:\nGolden slumber, sleep so deep\nPromises that we will keep\nGolden slumber, rest your head\nIn the warmth of this soft bed\n\nDream of meadows, dream of streams\nOf all your hopes and all your dreams\nWhen you wake the sun will shine\nEverything will be just fine` },
  { id:21, title:"Crystal Cave", artist:"Deep Earth", album:"Underground", duration:192, bpm:88, waveform:'triangle', genre:"Ambient",
    cover:grad("2b5876","4e4376"),
    notes:p(["C4","C4","C4","C4","G3","G3","G3","G3","A3","A3","A3","A3","F3","F3","F3","F3",
             "C4","E4","G4","C5","E5","C5","G4","E4","C4","E4","G4","C5","E5","C5","G4","E4",
             "D4","F4","A4","D5","F5","D5","A4","F4","D4","F4","A4","D5","F5","D5","A4","F4",
             "C4","E4","G4","C5","E5","C5","G4","E4","F3","A3","C4","F4","A4","F4","C4","A3",
             "C4","G4","C5","G4","C4","G3","C4","G4","C5","G4","C4","G3","A3","E4","A4","E4"]),
    lyrics:`Deep within the crystal cave\nWhere the earth and water lave\nStalactites of shimmering light\nTurn the darkness into bright\n\nEchoes bouncing off the walls\nNature's own majestic halls\nUnderground a world exists\nIn the silent, moving mists\n\nChorus:\nCrystal cave, show your light\nIn the everlasting night\nCrystal cave, clear and true\nReveal the beauty in the view` },
  { id:22, title:"Electric Dreams", artist:"Neon Pulse", album:"Synthetic", duration:200, bpm:142, waveform:'sawtooth', genre:"Electronic",
    cover:grad("4568dc","b06ab3"),
    notes:p(["C4","C4","Ds4","Ds4","F4","F4","G4","G4","C5","C5","Ds5","Ds5","F5","F5","G5","G5",
             "D4","D4","F4","F4","G4","G4","A4","A4","D5","D5","F5","F5","G5","G5","A5","A5",
             "C4","E4","G4","C5","E5","C5","G4","E4","C5","E5","C5","G4","E4","C4","E4","G4",
             "Ds4","G4","As4","Ds5","G5","Ds5","As4","G4","F4","A4","C5","F5","A5","F5","C5","A4"]),
    lyrics:`Electric dreams and circuits bright\nLighting up the synthetic night\nProcessor hums and LEDs glow\nIn this world of ones and zeros\n\nDigital love, binary heart\nTechnology and art impart\nA future where the real and fake\nA perfect fusion make\n\nChorus:\nElectric dreams, come alive\nIn the world where we thrive\nElectric dreams, pulse and flow\nIn the synthetic glow` },
];

// ============================================
// GENERATED SONGS (23-100)
// ============================================

const EXT_TITLES = [
  "Electric Horizon","Purple Dawn","Crystal Waters","Frozen Time",
  "Silver Lining","Dark Matter","Light Years","Quantum Leap",
  "Infinity Loop","Binary Stars","Phantom Waves","Echo Chamber",
  "Lunar Eclipse","Solar Wind","Nebula Dreams","Starfire",
  "Thunderstruck","Wildfire","Deep Current","Twilight Zone",
  "Daybreak","Nightfall","Moonrise Kingdom","Stardust Memories",
  "Crimson Tide","Sapphire Skies","Amber Glow","Emerald City",
  "Violet Hour","Indigo Nights","Scarlet Letter","Golden Hour",
  "Silver Screen","Bronze Age","Platinum Hits","Diamond Life",
  "Ruby Tuesday","Jade Empire","Opal Fire","Pearl Harbor",
  "Coral Reef","Ivory Tower","Sunstone","Onyx Storm",
  "Jazz Cafe","Blues Alley","Folk Tales","Rock Candy",
  "Pop Rocks","Soul Food","Funk Town","Disco Nights",
  "Reggae Sun","Ska Beat","Metal Dawn","Punk Wave",
  "Grunge Garden","Alt Realm","Indie Trail","Electro Swing",
  "House Party","Techno World","Trance Mission","Dub Station",
  "Drum Bass","Break Flow","Garage Sound","Grime Scene",
  "Folk Lore","Country Road","Blue Grass","Roots Revival",
  "Soul Train","Funkadelic","Boogie Nights","Rhythm Nation",
  "Harmony Hall","Melody Lane","Rhythm Room","Beat Street",
  "Tempo Run","Pitch Perfect","Note Worthy","Chord Progress",
  "Scale Model","Key Change","Time Sign","Bar Line",
  "Verse Chorus","Bridge Over","Solo Flight","Duet Night",
  "Trio Session","Ensemble Cast","Orchestra Pit","Final Bow",
  "Aurora Borealis","Midnight Sun","Solar Eclipse","Lunar Tide",
];
const EXT_ARTISTS = [
  "Neon Spectrum","The Echoes","Astral Projection","Digital Horizon",
  "Midnight Collective","Solar Array","Phantom Orchestra","Quantum State",
  "The Drifters","Crystal Method","Electric Souls","Beat Laboratory",
  "Sound Architects","Rhythm Division","Melody Makers","Harmony Project",
  "Waveform Studio","Frequency Band","Pulse Wave","Signal Path",
  "The Resonators","Amplitude","Stereo Hearts","Mono Tones",
  "The Overtones","Bass Line","Treble Clef","Alto Riders",
  "Tenor Rising","Soprano Sky","The Chromatics","Diatonic Scale",
  "Pentatonic","Octave Jump","The Syncopators","Poly Rhythms",
  "Counter Point","The Cadence","Staccato","Legato Flow",
  "Fortissimo","Dolce Vita","Subito","Con Moto",
  "Andante","Allegro","Vivace","Presto",
];
const EXT_ALBUMS = [
  "Horizons","Eclipse","Voyager","Genesis","Paradox",
  "Infinity","Momentum","Gravity","Velocity","Catalyst",
  "Spectrum","Prism","Reflection","Horizon","Elevation",
  "Transmission","Frequency","Resonance","Awakening","Essence",
  "Paradigm","Equation","Element","Compound","Solution",
  "Afterglow","Daydream","Reverie","Vision","Mirage",
  "Odyssey","Chronicle","Saga","Myth","Legend",
  "Outer Space","Inner Peace","Open Road","Close Up","Far Away",
  "Nexus","Vertex","Apex","Zenith","Pinnacle",
];
const EXT_SCALES = {
  'Electronic': p(['C4','Ds4','F4','G4','Gs4','As4','C5','Ds5','F5']),
  'Ambient': p(['C4','D4','E4','G4','A4','C5','D5','E5','G5']),
  'Pop': p(['C4','D4','E4','G4','A4','C5','D5','E5','G5']),
  'Classical': p(['C4','D4','E4','F4','G4','A4','B4','C5','D5']),
  'Hip-Hop': p(['C4','E4','G4','A4','C5','E5','G5','A5']),
  'R&B': p(['C4','E4','G4','B4','C5','E5','G5','B5']),
  'Rock': p(['C4','E4','G4','C5','E5','G5','C6','E6']),
  'Jazz': p(['C4','D4','E4','F4','G4','A4','B4','C5','D5']),
  'Folk': p(['C4','D4','E4','G4','A4','C5','D5','E5','G5']),
};
function extNotes(genre, len) {
  const s = EXT_SCALES[genre] || EXT_SCALES['Pop'];
  const r = [];
  for (let i = 0; i < len; i++) {
    const idx = (i * 7 + Math.floor(i / 4) * 3) % s.length;
    r.push(s[idx]);
    if (i % 8 === 7) r.push(s[(idx + 4) % s.length]);
  }
  return r.slice(0, len);
}
function extLyrics(title) {
  const p1 = ['Walking through the night','Under starlit skies','The morning comes','In the fading light',
    'Across the open sea','Through the crowded streets','Beyond the mountain peak','Into the great unknown'];
  const p2 = ['I can feel the rhythm','We dance through the air','Nothing stays the same','When we rise together',
    'Every moment counts','Time keeps moving on','The world keeps spinning','Dreams are born anew'];
  const p3 = ['Everything is alright','Our hearts are truly free','The music plays for us','We shine so brilliantly',
    'The night belongs to us','The light will guide us home','The road goes on forever','Love will find a way'];
  const c1 = ['take me higher','carry me away','set me free','light my way',
    'hold me closer','keep me warm','show me how','let me go'];
  const c2 = ['feel the fire','hear the sound','touch the sky','see the light',
    'chase the dream','find the truth','break the chains','heal the wound'];
  const c3 = ['Forever we will shine','Tonight we come alive','Together we survive','In harmony we thrive',
    'Nothing can hold us down','We rise above it all','The best is yet to come','Our journey has begun'];
  const b1 = ['Hold on to the feeling','Close your eyes and dream','Let the music take you','Feel the energy',
    'Trust the unknown path','Embrace the silent scream','Follow the melody','Find your harmony'];
  const b2 = ['This moment is forever','The night is still young','We are made of stars','Everything is possible',
    'Nothing is as it seems','Time is on our side','The answer is within','The future is now'];
  const o = ['Until we meet again','The end is just the start','Let the music play on','On and on forever',
    'This is our goodbye','The story never ends','We will return someday','Until next time'];
  const vi = p1[Math.floor(Math.random()*p1.length)], v2 = p2[Math.floor(Math.random()*p2.length)];
  const v3 = p3[Math.floor(Math.random()*p3.length)], ci = c1[Math.floor(Math.random()*c1.length)];
  const cii = c2[Math.floor(Math.random()*c2.length)], ciii = c3[Math.floor(Math.random()*c3.length)];
  const bi = b1[Math.floor(Math.random()*b1.length)], bii = b2[Math.floor(Math.random()*b2.length)];
  const oi = o[Math.floor(Math.random()*o.length)];
  return `${vi}\n${v2}\n${v3}\n\nChorus:\n${title}, ${ci}\n${title}, ${cii}\n${ciii}\n\nBridge:\n${bi}\n${bii}\n\n${title}...\n${oi}`;
}
const EXT_PALETTES = [
  ['#FF6B6B','#FFB347'],['#667eea','#764ba2'],['#f093fb','#f5576c'],
  ['#4facfe','#00f2fe'],['#43e97b','#38f9d7'],['#fa709a','#fee140'],
  ['#a18cd1','#fbc2eb'],['#fccb90','#d57eeb'],['#e0c3fc','#8ec5fc'],
  ['#f5576c','#ff6f91'],['#30cfd0','#330867'],['#5ee7df','#b490ca'],
  ['#d299c2','#fef9d7'],['#f5b7ea','#a18cd1'],['#96fbc4','#f9f586'],
  ['#0c3483','#a2b6df'],['#a770ef','#cf8bf3'],['#00b4db','#0083b0'],
  ['#e44d26','#f16529'],['#2193b0','#6dd5ed'],['#cc2b5e','#753a88'],
  ['#42275a','#734b6d'],['#b224ef','#7579ff'],['#654ea3','#eaafc8'],
  ['#e96443','#904e95'],['#0b8793','#360033'],['#a73737','#7a2828'],
  ['#00c9ff','#92fe9d'],['#f7971e','#ffd200'],['#d31027','#ea384d'],
  ['#16222a','#3a6073'],['#1f4037','#99f2c8'],['#3a1c71','#d76d77'],
  ['#1488cc','#2b32b2'],['#004e92','#000428'],['#e65c00','#f9d423'],
];
function extGenres(i) { return ['Electronic','Ambient','Pop','Classical','Hip-Hop','R&B','Rock','Jazz','Folk'][i % 9]; }
function extWave(i) { return ['sine','triangle','sawtooth','square'][i % 4]; }

(function() {
  let idx = 0;
  for (let id = 23; id <= 100; id++) {
    const title = EXT_TITLES[idx % EXT_TITLES.length];
    const artist = EXT_ARTISTS[idx % EXT_ARTISTS.length];
    const album = EXT_ALBUMS[Math.floor(idx / 2) % EXT_ALBUMS.length];
    const genre = extGenres(idx);
    const waveform = extWave(idx);
    const bpm = 75 + (idx * 7 + 13) % 75;
    const duration = 160 + (idx * 11 + 7) % 60;
    const p = EXT_PALETTES[idx % EXT_PALETTES.length];
    SONGS.push({
      id, title, artist, album, duration, bpm, waveform, genre,
      cover: `linear-gradient(135deg, ${p[0]}, ${p[1]})`,
      notes: extNotes(genre, 64),
      lyrics: extLyrics(title),
    });
    idx++;
  }
})();

function grad(...colors) {
  return `linear-gradient(135deg, ${colors.map(c => c.startsWith('#') ? c : '#' + c).join(', ')})`;
}

function extractColors(str) {
  const m = (str || '').match(/#?[a-f0-9]{6}/gi);
  return m ? m.map(c => c.startsWith('#') ? c : '#' + c) : ['#FF6B6B', '#FFB347'];
}

function generateArtSVG(title, id, colors) {
  const initial = (title || '?')[0].toUpperCase();
  const layouts = [
    () => `
      <circle cx="150" cy="150" r="${88 + (id % 4) * 12}" fill="rgba(255,255,255,0.05)"/>
      <circle cx="${138 + (id % 6) * 4}" cy="${128 + (id % 5) * 5}" r="${48 + (id % 5) * 6}" fill="rgba(255,255,255,0.04)"/>
      <circle cx="${162 - (id % 5) * 3}" cy="${118 + (id % 6) * 4}" r="${28 + (id % 7) * 3}" fill="rgba(255,255,255,0.06)"/>
      <circle cx="150" cy="150" r="5" fill="rgba(255,255,255,0.1)"/>`,
    () => { let s=''; for(let i=0;i<6;i++) s+=`<rect x="0" y="${i*50}" width="300" height="${14+(id%5)}" fill="rgba(255,255,255,0.04)" transform="rotate(${35+(id%20)} 150 150)"/>`; return s; },
    () => { let s=''; const n=6+(id%5); for(let i=0;i<n;i++){ const a=(i/n)*360,r=a*Math.PI/180; s+=`<line x1="150" y1="150" x2="${150+Math.cos(r)*140}" y2="${150+Math.sin(r)*140}" stroke="rgba(255,255,255,0.05)" stroke-width="${4+(id%3)}" stroke-linecap="round"/>`; } return s; },
    () => { let s=''; for(let x=0;x<300;x+=38+(id%6)*2){ s+=`<line x1="${x}" y1="0" x2="${x}" y2="300" stroke="rgba(255,255,255,0.04)" stroke-width="${2+(id%3)}"/>`; } for(let y=0;y<300;y+=38+(id%5)*2){ s+=`<line x1="0" y1="${y}" x2="300" y2="${y}" stroke="rgba(255,255,255,0.04)" stroke-width="${2+(id%3)}"/>`; } return s; },
    () => { let s=''; for(let i=0;i<7;i++){ const x=30+i*38,y=120+Math.sin(i*.9+id)*40; s+=`<circle cx="${x}" cy="${y}" r="${10+(id%8)}" fill="rgba(255,255,255,0.04)"/><circle cx="${x+10}" cy="${y+50-Math.sin(i*.7+id)*20}" r="${6+(id%5)}" fill="rgba(255,255,255,0.03)"/>`; } return s; },
    () => { let s=''; const n=5+(id%4); for(let i=0;i<n;i++){ const a=(i/n)*360,r=a*Math.PI/180,x=150+Math.cos(r)*70,y=150+Math.sin(r)*70,sz=15+(id%10); s+=`<polygon points="${x},${y-sz} ${x+sz},${y} ${x},${y+sz} ${x-sz},${y}" fill="rgba(255,255,255,0.04)" transform="rotate(${a+45} ${x} ${y})"/>`; } return s; },
  ];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">${colors.map((c,i) => `<stop offset="${i*50}%" stop-color="${c.startsWith('#')?c:'#'+c}"/>`).join('')}</linearGradient></defs>
    <rect width="300" height="300" fill="url(#g)"/>
    ${layouts[(id||1)%layouts.length]()}
    <text x="150" y="185" text-anchor="middle" font-family="'Segoe UI',Arial,sans-serif" font-size="${70+(id%5)*4}" font-weight="700" fill="rgba(255,255,255,0.12)" letter-spacing="2">${initial}</text>
  </svg>`;
  return `url('data:image/svg+xml;base64,${btoa(svg)}') center / cover no-repeat`;
}

function songCover(song) {
  if (!song) return `linear-gradient(135deg, #FF6B6B, #FFB347)`;
  return generateArtSVG(song.title, song.id, extractColors(song.cover));
}
function playlistCover(pl) {
  return generateArtSVG(pl.name, pl.id, extractColors(pl.cover));
}

const ARTISTS = [...new Set(SONGS.map(s => s.artist))].map(name => {
  const songCount = SONGS.filter(s => s.artist === name).length;
  return { name, songCount, cover: SONGS.find(s => s.artist === name).cover };
});

const ALBUMS = [...new Set(SONGS.map(s => s.album))].map(name => {
  const songs = SONGS.filter(s => s.album === name);
  return { name, artist: songs[0].artist, songCount: songs.length, cover: songs[0].cover };
});

// ============================================
// AUDIO ENGINE (Real-time oscillator scheduling)
// ============================================

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.gainNode = null;
    this.analyserNode = null;
    this._volume = 0.8;
    this._offset = 0;
    this._paused = false;
    this._playing = false;
    this._startTime = 0;
    this.currentSongId = null;
    this.analyserData = null;
    this.onTimeUpdate = null;
    this.onEnded = null;
    this._timerId = null;
    this._nodes = [];
    this._schedTimer = null;
    this._bassOsc = null;
  }

  init() {
    if (this.ctx) return;
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.gainNode = this.ctx.createGain();
    this.gainNode.gain.value = this._volume;
    this.analyserNode = this.ctx.createAnalyser();
    this.analyserNode.fftSize = 256;
    this.gainNode.connect(this.analyserNode);
    this.analyserNode.connect(this.ctx.destination);
    this.analyserData = new Uint8Array(this.analyserNode.frequencyBinCount);
  }

  play(songId, offset = 0) {
    this.stop();
    const song = SONGS.find(s => s.id === songId);
    if (!song || !this.ctx) return;
    this.currentSongId = songId;
    this._playing = true;
    this._paused = false;
    this._offset = offset;
    this._startTime = this.ctx.currentTime - offset;
    this._scheduleNotes(song, offset);
    this._startTimer();
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  _scheduleNotes(song, startOffset) {
    const bpm = song.bpm || 120;
    const beatDuration = 60 / bpm;
    const noteSpacing = beatDuration * 0.5;
    const totalDuration = song.duration;
    const notes = song.notes;
    const lookAhead = 0.5;
    let lastScheduled = startOffset;

    // Start bass drone immediately
    const bo = this.ctx.createOscillator();
    const bg = this.ctx.createGain();
    bo.type = 'sine';
    bo.frequency.value = (notes[0] || 261.63) / 2;
    bg.gain.value = 0.04;
    bo.connect(bg);
    bg.connect(this.gainNode);
    bo.start(this.ctx.currentTime);
    bo.stop(this.ctx.currentTime + totalDuration - startOffset + 1);
    this._bassOsc = bo;
    this._nodes.push({ osc: bo, gain: bg });

    const sched = () => {
      if (!this._playing) return;
      const now = this.ctx.currentTime;
      const elapsed = now - this._startTime;
      if (elapsed >= totalDuration) {
        this._playing = false;
        if (this.onEnded) this.onEnded();
        return;
      }
      for (let i = 0; i < notes.length; i++) {
        const noteTime = i * noteSpacing;
        if (noteTime <= elapsed + lookAhead && noteTime > elapsed - 0.1 && noteTime > lastScheduled) {
          const absTime = this._startTime + noteTime;
          const dur = noteSpacing * 0.85;
          const freq = notes[i];
          if (!freq) continue;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = song.waveform || 'sine';
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0, absTime);
          gain.gain.linearRampToValueAtTime(0.22, absTime + 0.005);
          gain.gain.setValueAtTime(0.22, absTime + dur * 0.5);
          gain.gain.exponentialRampToValueAtTime(0.001, absTime + dur);
          osc.connect(gain);
          gain.connect(this.gainNode);
          osc.start(absTime);
          osc.stop(absTime + dur);
          this._nodes.push({ osc, gain });
          lastScheduled = noteTime;
        }
      }
      this._schedTimer = setTimeout(sched, 200);
    };
    sched();
  }

  pause() {
    if (this._playing) {
      this._offset += this.ctx.currentTime - this._startTime;
      this._playing = false;
      this._paused = true;
      this._stopTimer();
      this._cleanupNodes();
    }
  }

  resume() {
    if (this._paused && this.currentSongId) this.play(this.currentSongId, this._offset);
  }

  stop() {
    this._playing = false;
    this._paused = false;
    this._offset = 0;
    this.currentSongId = null;
    this._stopTimer();
    this._cleanupNodes();
  }

  _cleanupNodes() {
    if (this._schedTimer) { clearTimeout(this._schedTimer); this._schedTimer = null; }
    this._bassOsc = null;
    this._nodes.forEach(n => { try { n.osc.stop(); } catch(e) {} });
    this._nodes = [];
  }

  seek(time) {
    if (this.currentSongId) {
      const song = SONGS.find(s => s.id === this.currentSongId);
      const dur = song ? song.duration : 180;
      time = Math.max(0, Math.min(time, dur));
      const wasPlaying = this._playing || this._paused;
      if (wasPlaying) this.play(this.currentSongId, time);
      else this._offset = time;
    }
  }

  getCurrentTime() {
    if (!this._playing) return this._offset;
    return this._offset + (this.ctx.currentTime - this._startTime);
  }

  getDuration() {
    const song = SONGS.find(s => s.id === this.currentSongId);
    return song ? song.duration : 0;
  }

  getAnalyserData() {
    if (this.analyserNode && this._playing) {
      try { this.analyserNode.getByteFrequencyData(this.analyserData); } catch(e) {}
      return this.analyserData;
    }
    return null;
  }

  get volume() { return this._volume; }
  set volume(v) { this._volume = v; if (this.gainNode) this.gainNode.gain.value = v; }
  get playing() { return this._playing; }
  get paused() { return this._paused; }

  _startTimer() {
    this._stopTimer();
    this._timerId = setInterval(() => {
      if (this.onTimeUpdate) this.onTimeUpdate(this.getCurrentTime());
    }, 250);
  }

  _stopTimer() {
    if (this._timerId) { clearInterval(this._timerId); this._timerId = null; }
  }
}

// ============================================
// STATE
// ============================================

const STATE_KEY = 'vibex_player_state';

function defaultState() {
  return {
    currentView: 'home', currentSongId: null, isPlaying: false,
    shuffle: false, repeat: 'off', volume: 0.8, muted: false,
    searchQuery: '', searchFilter: 'all', favorites: [], recentlyPlayed: [],
    playlists: [], queue: [], theme: 'dark', username: 'Music Lover',
    songPlayCount: {}, currentPlaylistId: null, libraryView: 'list', libraryTab: 'songs',
  };
}

let state = defaultState();

function loadState() {
  try {
    const saved = localStorage.getItem(STATE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      state = { ...defaultState(), ...parsed };
    }
  } catch(e) {}
}

function saveState() {
  try {
    const toSave = {
      favorites: state.favorites, recentlyPlayed: state.recentlyPlayed.slice(0, 100),
      playlists: state.playlists, queue: state.queue, theme: state.theme,
      username: state.username, songPlayCount: state.songPlayCount,
      volume: state.volume, muted: state.muted, shuffle: state.shuffle,
      repeat: state.repeat, libraryView: state.libraryView, libraryTab: state.libraryTab,
    };
    localStorage.setItem(STATE_KEY, JSON.stringify(toSave));
  } catch(e) {}
}

// ============================================
// TOAST
// ============================================

const toastContainer = document.getElementById('toastContainer');

function showToast(message, type = 'success', duration = 3000) {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <svg class="toast-icon ${type}" viewBox="0 0 24 24" width="18" height="18">
      ${type === 'success' ? '<polyline points="20 6 9 17 4 12" fill="none" stroke="currentColor" stroke-width="2"/>' :
        type === 'error' ? '<path d="M18 6L6 18M6 6l12 12" fill="none" stroke="currentColor" stroke-width="2"/>' :
        '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 16v-4M12 8h.01" stroke="currentColor" stroke-width="2" fill="none"/>'}
    </svg>
    <span>${message}</span>`;
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('hiding');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ============================================
// HELPERS
// ============================================

function formatTime(s) { if (!s || isNaN(s)) return '0:00'; return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`; }
function shuffleArray(arr) { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function debounce(fn, ms) { let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); }; }
function getCoverStyle(song) { return songCover(song); }

function getRandomCoverColor(id) {
  const colors = [['#FF6B6B','#FFB347'],['#FF8E8E','#FFD93D'],['#E55A5A','#FF9F9F'],['#FF6B6B','#CC4444'],['#FFB347','#FFD93D']];
  const c = colors[(id || 1) % colors.length];
  return `linear-gradient(135deg, ${c[0]}, ${c[1]})`;
}

const audio = new AudioEngine();

// ============================================
// NAVIGATION
// ============================================

function navigateTo(view, data) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.nav-item, .mobile-nav-item').forEach(v => v.classList.toggle('active', v.dataset.view === view));
  const target = document.getElementById(`view-${view}`);
  if (target) { target.classList.add('active'); state.currentView = view; if (view === 'playlist') state.currentPlaylistId = data; }
  closeSidebarMobile();
  document.getElementById('mainContent').scrollTop = 0;
}

// ============================================
// RENDER
// ============================================

function renderFeaturedPlaylists() {
  const grid = document.getElementById('featuredPlaylistsGrid');
  const pls = [
    { name: 'Electronic Essentials', songs: SONGS.filter(s => s.genre === 'Electronic'), cover: grad('FF6B6B','FFB347') },
    { name: 'Ambient Relaxation', songs: SONGS.filter(s => s.genre === 'Ambient'), cover: grad('FF8E8E','FFD93D') },
    { name: 'Pop Hits', songs: SONGS.filter(s => s.genre === 'Pop'), cover: grad('E55A5A','FF9F9F') },
    { name: 'Classical Vibes', songs: SONGS.filter(s => s.genre === 'Classical'), cover: grad('FF6B6B','CC4444') },
  ];
  grid.innerHTML = pls.map(pl => `
    <div class="card" onclick="playPlaylistByName('${pl.name}')">
      <div class="card-img" style="background:${playlistCover(pl)}">
        <div class="card-play-btn"><svg viewBox="0 0 24 24" width="18" height="18"><polygon points="8 5 19 12 8 19 8 5" fill="currentColor"/></svg></div>
      </div>
      <div class="card-title">${pl.name}</div>
      <div class="card-subtitle">${pl.songs.length} songs</div>
    </div>`).join('');
}

function renderTrendingSongs() { renderSongList(SONGS.slice(0, 8), document.getElementById('trendingSongList'), { showIndex: true }); }

function renderPopularArtists() {
  const grid = document.getElementById('popularArtistsGrid');
  grid.innerHTML = ARTISTS.slice(0, 6).map(a => {
    const s = SONGS.find(s => s.artist === a.name);
    return `<div class="card" onclick="searchArtist('${a.name}')">
      <div class="card-img rounded" style="background:${songCover(s)}">
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:2.5rem;color:#fff;font-weight:700">${a.name[0]}</div>
        <div class="card-play-btn"><svg viewBox="0 0 24 24" width="18" height="18"><polygon points="8 5 19 12 8 19 8 5" fill="currentColor"/></svg></div>
      </div>
      <div class="card-title">${a.name}</div>
      <div class="card-subtitle">Artist</div>
    </div>`;
  }).join('');
}

function renderRecommendedAlbums() {
  const grid = document.getElementById('recommendedAlbumsGrid');
  grid.innerHTML = ALBUMS.slice(0, 6).map(a => {
    const s = SONGS.find(s => s.album === a.name);
    return `<div class="card" onclick="searchAlbum('${a.name}')">
      <div class="card-img" style="background:${songCover(s)}">
        <div class="card-play-btn"><svg viewBox="0 0 24 24" width="18" height="18"><polygon points="8 5 19 12 8 19 8 5" fill="currentColor"/></svg></div>
      </div>
      <div class="card-title">${a.name}</div>
      <div class="card-subtitle">${a.artist}</div>
    </div>`;
  }).join('');
}

function renderSongList(songs, container, opts = {}) {
  const { showIndex = false, showFav = true, showQueue = true, playlistId = null } = opts;
  container.innerHTML = songs.length ? songs.map((song, i) => {
    const isActive = state.currentSongId === song.id && (audio.playing || audio.paused);
    const isFav = state.favorites.includes(song.id);
    return `
    <div class="song-item ${isActive ? 'active' : ''}" data-song-id="${song.id}" draggable="${!!playlistId}" data-playlist-id="${playlistId || ''}">
      ${showIndex ? `<span class="song-index">${isActive ? '<div class="playing-indicator"><span></span><span></span><span></span><span></span></div>' : (i + 1)}</span>` : ''}
      <div class="song-cover" style="background:${getCoverStyle(song)}"><div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,0.6);font-size:.7rem;font-weight:600">${song.title[0]}</div></div>
      <div class="song-info"><div class="song-title">${song.title}</div><div class="song-artist">${song.artist}</div></div>
      <div class="song-actions">
        ${showFav ? `<button class="btn-icon song-fav-btn ${isFav ? 'liked' : ''}" onclick="event.stopPropagation();toggleFavorite(${song.id})"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"/></svg></button>` : ''}
        ${showQueue ? `<button class="btn-icon song-add-queue" onclick="event.stopPropagation();addToQueue(${song.id})"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" fill="none"/></svg></button>` : ''}
        <span class="song-duration">${formatTime(song.duration)}</span>
      </div>
    </div>`}).join('') : '<div style="padding:40px;text-align:center;color:var(--text-subdued)">No songs found</div>';
  container.querySelectorAll('.song-item').forEach(el => {
    el.addEventListener('click', () => { const id = parseInt(el.dataset.songId); playSong(id); });
  });
  if (playlistId) setupDragDrop(container, playlistId);
}

function setupDragDrop(container, playlistId) {
  let dragItem = null;
  container.querySelectorAll('.song-item').forEach(el => {
    el.addEventListener('dragstart', (e) => { dragItem = el; el.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; });
    el.addEventListener('dragend', () => { el.classList.remove('dragging'); dragItem = null; });
    el.addEventListener('dragover', (e) => { e.preventDefault(); el.classList.add('drag-over'); });
    el.addEventListener('dragleave', () => { el.classList.remove('drag-over'); });
    el.addEventListener('drop', (e) => {
      e.preventDefault(); el.classList.remove('drag-over');
      if (dragItem && dragItem !== el) { reorderPlaylistSongs(playlistId, parseInt(dragItem.dataset.songId), parseInt(el.dataset.songId)); }
    });
  });
}

function reorderPlaylistSongs(playlistId, fromId, toId) {
  const pl = state.playlists.find(p => p.id === playlistId);
  if (!pl) return;
  const fromIdx = pl.songs.indexOf(fromId), toIdx = pl.songs.indexOf(toId);
  if (fromIdx < 0 || toIdx < 0) return;
  pl.songs.splice(fromIdx, 1);
  pl.songs.splice(toIdx, 0, fromId);
  saveState();
  renderPlaylistDetail(playlistId);
  renderPlaylistSidebar();
  showToast('Playlist reordered', 'info');
}

// ============================================
// PLAYER CONTROLS
// ============================================

function getCurrentSong() { return SONGS.find(s => s.id === state.currentSongId) || null; }

async function playSong(id) {
  if (!audio.ctx) audio.init();
  const song = SONGS.find(s => s.id === id);
  if (!song) return;
  if (audio.ctx.state === 'suspended') await audio.ctx.resume();
  state.currentSongId = id;
  state.isPlaying = true;
  state.recentlyPlayed = state.recentlyPlayed.filter(s => s !== id);
  state.recentlyPlayed.unshift(id);
  if (state.recentlyPlayed.length > 100) state.recentlyPlayed.pop();
  state.songPlayCount[id] = (state.songPlayCount[id] || 0) + 1;
  saveState();
  audio.onEnded = onSongEnded;
  audio.onTimeUpdate = updatePlayerProgress;
  audio.play(id);
  updatePlayerUI();
  updateAllSongLists();
  renderQueue();
  renderRecentlyPlayed();
  renderFavoritesList();
  renderLyrics();
  showToast(`Now playing: ${song.title}`, 'info');
}

function togglePlay() {
  if (!state.currentSongId) { if (SONGS.length) playSong(SONGS[0].id); return; }
  if (audio.playing) { audio.pause(); state.isPlaying = false; }
  else if (audio.paused) { audio.resume(); state.isPlaying = true; }
  else { playSong(state.currentSongId); }
  updatePlayerUI();
  updateAllSongLists();
}

function nextSong() {
  const songs = getCurrentPlaylistSongs();
  if (!songs.length) return;
  let nextId;
  const currentIdx = songs.indexOf(state.currentSongId);
  if (state.shuffle) {
    const remaining = songs.filter(id => id !== state.currentSongId);
    nextId = remaining.length ? remaining[Math.floor(Math.random() * remaining.length)] : songs[0];
  } else {
    nextId = currentIdx < songs.length - 1 ? songs[currentIdx + 1] : songs[0];
  }
  if (nextId) playSong(nextId);
}

function prevSong() {
  const songs = getCurrentPlaylistSongs();
  if (!songs.length) return;
  const currentIdx = songs.indexOf(state.currentSongId);
  const prevId = currentIdx > 0 ? songs[currentIdx - 1] : songs[songs.length - 1];
  if (prevId) playSong(prevId);
}

function getCurrentPlaylistSongs() {
  if (state.queue.length) return [state.currentSongId, ...state.queue].filter(Boolean);
  if (state.currentPlaylistId) { const pl = state.playlists.find(p => p.id === state.currentPlaylistId); if (pl && pl.songs.length) return pl.songs; }
  return SONGS.map(s => s.id);
}

function onSongEnded() {
  if (state.repeat === 'one') { if (state.currentSongId) playSong(state.currentSongId); }
  else {
    if (state.queue.length) { const nextId = state.queue.shift(); saveState(); renderQueue(); playSong(nextId); }
    else nextSong();
  }
}

function toggleShuffle() { state.shuffle = !state.shuffle; saveState(); updatePlayerUI(); showToast(state.shuffle ? 'Shuffle on' : 'Shuffle off', 'info'); }

function toggleRepeat() {
  const modes = ['off', 'one', 'all'];
  state.repeat = modes[(modes.indexOf(state.repeat) + 1) % modes.length];
  saveState(); updatePlayerUI(); showToast(`Repeat: ${state.repeat === 'off' ? 'Off' : state.repeat === 'one' ? 'One' : 'All'}`, 'info');
}

function seekTo(pct) { const dur = audio.getDuration(); audio.seek((pct / 100) * dur); }

function setVolume(val) { audio.volume = val; state.volume = val; state.muted = val === 0; saveState(); updateVolumeUI(); }

function toggleMute() {
  if (state.muted) { audio.volume = state.volume || 0.8; state.muted = false; }
  else { state.volume = audio.volume || 0.8; audio.volume = 0; state.muted = true; }
  saveState(); updateVolumeUI();
}

// ============================================
// PLAYER UI
// ============================================

function updatePlayerUI() {
  const playBtn = document.getElementById('playBtn');
  const playIcon = playBtn.querySelector('.play-icon');
  const pauseIcon = playBtn.querySelector('.pause-icon');
  const song = getCurrentSong();
  document.getElementById('playerSongTitle').textContent = song ? song.title : 'No song playing';
  document.getElementById('playerSongArtist').textContent = song ? song.artist : 'Select a song to begin';
  const coverImg = document.getElementById('playerCoverImg');
  const coverPlaceholder = document.querySelector('.player-cover-placeholder');
  const playerCover = document.querySelector('.player-cover');
  if (song) { coverImg.style.background = getCoverStyle(song); coverImg.classList.add('show'); coverPlaceholder.style.display = 'none'; playerCover.classList.toggle('playing', audio.playing); }
  else { coverImg.classList.remove('show'); coverPlaceholder.style.display = 'flex'; playerCover.classList.remove('playing'); }
  if (audio.playing) { playIcon.style.display = 'none'; pauseIcon.style.display = 'block'; }
  else { playIcon.style.display = 'block'; pauseIcon.style.display = 'none'; }
  document.getElementById('shuffleBtn').classList.toggle('active', state.shuffle);
  const repeatBtn = document.getElementById('repeatBtn');
  repeatBtn.classList.toggle('active', state.repeat !== 'off');
  updateFavoriteBtn();
}

function updateFavoriteBtn() {
  const btn = document.getElementById('playerFavoriteBtn');
  const song = getCurrentSong();
  if (!song) { btn.classList.remove('liked'); return; }
  const isFav = state.favorites.includes(song.id);
  btn.classList.toggle('liked', isFav);
  btn.querySelector('svg').innerHTML = isFav ?
    '<path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" fill="currentColor"/>' :
    '<path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" fill="none" stroke="currentColor" stroke-width="2"/>';
}

function updatePlayerProgress(time) {
  const dur = audio.getDuration();
  const current = time || audio.getCurrentTime() || 0;
  const pct = dur > 0 ? (current / dur) * 100 : 0;
  document.getElementById('currentTime').textContent = formatTime(current);
  document.getElementById('totalTime').textContent = formatTime(dur);
  document.getElementById('progressFill').style.width = `${Math.min(pct, 100)}%`;
  document.getElementById('progressThumb').style.left = `${Math.min(pct, 100)}%`;
}

function updateVolumeUI() {
  const vol = audio.volume || 0;
  const pct = vol * 100;
  document.getElementById('volumeFill').style.width = `${pct}%`;
  document.getElementById('volumeThumb').style.left = `${pct}%`;
  const high = document.querySelector('.volume-high'), low = document.querySelector('.volume-low'), muted = document.querySelector('.volume-muted');
  [high, low, muted].forEach(el => el.style.display = 'none');
  if (state.muted || vol === 0) muted.style.display = 'block';
  else if (vol < 0.5) low.style.display = 'block';
  else high.style.display = 'block';
}

function updateAllSongLists() {
  const v = state.currentView;
  if (v === 'home') renderTrendingSongs();
  if (v === 'favorites') renderFavoritesList();
  if (v === 'recent') renderRecentlyPlayed();
  if (v === 'playlist' && state.currentPlaylistId) renderPlaylistDetail(state.currentPlaylistId);
  if (v === 'library') renderLibrarySongs();
}

// ============================================
// PLAYLISTS
// ============================================

function createPlaylist(name, desc = '') {
  const id = Date.now() + Math.floor(Math.random() * 1000);
  const c = ['#FF6B6B,#FFB347','#FF8E8E,#FFD93D','#E55A5A,#FF9F9F','#CC4444,#FF6B6B','#FFB347,#FFD93D'][state.playlists.length % 5];
  const pl = { id, name: name.trim() || 'New Playlist', description: desc, songs: [], cover: `linear-gradient(135deg, ${c})`, createdAt: new Date().toISOString() };
  state.playlists.push(pl);
  saveState(); renderPlaylistSidebar();
  showToast(`Playlist "${pl.name}" created`, 'success');
  return pl;
}

function deletePlaylist(id) {
  const pl = state.playlists.find(p => p.id === id);
  if (!pl || !confirm(`Delete "${pl.name}"?`)) return;
  state.playlists = state.playlists.filter(p => p.id !== id);
  if (state.currentPlaylistId === id) { state.currentPlaylistId = null; navigateTo('library'); }
  saveState(); renderPlaylistSidebar();
  showToast(`Playlist "${pl.name}" deleted`, 'info');
}

function addSongToPlaylist(songId, playlistId) {
  const pl = state.playlists.find(p => p.id === playlistId);
  if (!pl) return false;
  if (pl.songs.includes(songId)) { showToast('Song already in playlist', 'error'); return false; }
  pl.songs.push(songId);
  saveState(); renderPlaylistSidebar();
  showToast(`Added to "${pl.name}"`, 'success');
  return true;
}

function removeSongFromPlaylist(songId, playlistId) {
  const pl = state.playlists.find(p => p.id === playlistId);
  if (!pl) return;
  pl.songs = pl.songs.filter(id => id !== songId);
  saveState(); renderPlaylistSidebar();
  if (state.currentPlaylistId === playlistId) renderPlaylistDetail(playlistId);
  showToast(`Removed from "${pl.name}"`, 'info');
}

function renderPlaylistSidebar() {
  const list = document.getElementById('playlistsList');
  list.innerHTML = state.playlists.map(pl => `
    <div class="playlist-item ${state.currentView === 'playlist' && state.currentPlaylistId === pl.id ? 'active' : ''}" data-playlist-id="${pl.id}">
      <div class="playlist-item-cover" style="background:${playlistCover(pl)}"><span>${pl.name[0]}</span></div>
      <div class="playlist-item-info" onclick="openPlaylist(${pl.id})"><div class="playlist-item-name">${pl.name}</div><div class="playlist-item-count">${pl.songs.length} songs</div></div>
      <button class="btn-icon playlist-item-delete" onclick="event.stopPropagation();deletePlaylist(${pl.id})"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" fill="none"/></svg></button>
    </div>`).join('');
}

function openPlaylist(id) { state.currentPlaylistId = id; navigateTo('playlist', id); renderPlaylistDetail(id); }

function renderPlaylistDetail(id) {
  const pl = state.playlists.find(p => p.id === id);
  if (!pl) { navigateTo('library'); return; }
  document.getElementById('playlistDetailInfo').innerHTML = `
    <div class="playlist-detail-cover" style="background:${playlistCover(pl)}"><span style="font-size:3rem;color:rgba(255,255,255,0.8)">${pl.name[0]}</span></div>
    <div class="playlist-detail-text"><span class="label">Playlist</span><h2>${pl.name}</h2><p>${pl.description ? pl.description + ' &bull; ' : ''}${pl.songs.length} songs</p></div>`;
  const playlistSongs = pl.songs.map(id => SONGS.find(s => s.id === id)).filter(Boolean);
  renderSongList(playlistSongs, document.getElementById('playlistDetailSongs'), { showIndex: true, showFav: true, showQueue: true, playlistId: pl.id });
  document.getElementById('playlistPlayAll').onclick = () => { if (pl.songs.length) playSong(pl.songs[0]); };
  document.getElementById('playlistShufflePlay').onclick = () => {
    if (pl.songs.length) { const shuffled = shuffleArray(pl.songs); state.queue = shuffled.filter(id => id !== shuffled[0]); saveState(); playSong(shuffled[0]); renderQueue(); }
  };
}

// ============================================
// FAVORITES
// ============================================

function toggleFavorite(songId) {
  const idx = state.favorites.indexOf(songId);
  if (idx > -1) { state.favorites.splice(idx, 1); showToast('Removed from favorites', 'info'); }
  else { state.favorites.push(songId); showToast('Added to favorites', 'success'); }
  saveState(); updateFavoriteBtn(); updateAllSongLists();
  if (state.currentView === 'favorites') renderFavoritesList();
}

function renderFavoritesList() {
  const container = document.getElementById('favoritesList');
  const favSongs = state.favorites.map(id => SONGS.find(s => s.id === id)).filter(Boolean);
  document.getElementById('favoritesCount').textContent = `${favSongs.length} song${favSongs.length !== 1 ? 's' : ''}`;
  renderSongList(favSongs, container, { showIndex: true, showAlbum: true });
}

// ============================================
// RECENTLY PLAYED
// ============================================

function renderRecentlyPlayed() {
  const container = document.getElementById('recentList');
  const recentSongs = state.recentlyPlayed.map(id => SONGS.find(s => s.id === id)).filter(Boolean).slice(0, 20);
  container.innerHTML = recentSongs.length === 0
    ? '<div style="padding:40px;text-align:center;color:var(--text-subdued)">No recently played songs</div>'
    : '';
  if (recentSongs.length) renderSongList(recentSongs, container, { showIndex: false, showAlbum: true });
}

// ============================================
// SEARCH
// ============================================

function performSearch(query, filter) {
  const results = document.getElementById('searchResults');
  if (!query.trim()) {
    results.innerHTML = '<div class="search-placeholder"><svg viewBox="0 0 24 24" width="48" height="48"><circle cx="11" cy="11" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="1.5" fill="none"/></svg><h3>Search your music</h3><p>Find songs, artists, and albums you love</p></div>';
    return;
  }
  const q = query.toLowerCase();
  let matchedSongs = SONGS.filter(s => s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q) || s.album.toLowerCase().includes(q));
  let matchedArtists = (filter === 'all' || filter === 'artists') ? ARTISTS.filter(a => a.name.toLowerCase().includes(q)) : [];
  let matchedAlbums = (filter === 'all' || filter === 'albums') ? ALBUMS.filter(a => a.name.toLowerCase().includes(q)) : [];
  if (filter === 'songs') { matchedArtists = []; matchedAlbums = []; }
  if (filter === 'artists') { matchedSongs = []; matchedAlbums = []; }
  if (filter === 'albums') { matchedSongs = []; matchedArtists = []; }
  let html = '';
  if (matchedArtists.length) {
    html += `<h3 style="margin:16px 0 8px;font-size:1.1rem">Artists</h3><div class="card-grid card-grid-artists" style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px">`;
    html += matchedArtists.map(a => { const s = SONGS.find(s => s.artist === a.name); return `<div class="card" onclick="searchArtist('${a.name}')"><div class="card-img rounded" style="background:${songCover(s)}"><div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:2rem;color:#fff;font-weight:700">${a.name[0]}</div></div><div class="card-title" style="text-align:center">${a.name}</div><div class="card-subtitle" style="text-align:center">Artist</div></div>`; }).join('');
    html += `</div>`;
  }
  if (matchedAlbums.length) {
    html += `<h3 style="margin:16px 0 8px;font-size:1.1rem">Albums</h3><div class="card-grid" style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px">`;
    html += matchedAlbums.map(a => { const s = SONGS.find(s => s.album === a.name); return `<div class="card" onclick="searchAlbum('${a.name}')"><div class="card-img" style="background:${songCover(s)}"></div><div class="card-title">${a.name}</div><div class="card-subtitle">${a.artist}</div></div>`; }).join('');
    html += `</div>`;
  }
  if (matchedSongs.length) {
    html += `<h3 style="margin:16px 0 8px;font-size:1.1rem">Songs</h3><div class="song-list" id="searchSongList">`;
    const tc = document.createElement('div');
    renderSongList(matchedSongs, tc, { showIndex: true, showAlbum: true });
    html += tc.innerHTML; html += `</div>`;
  }
  if (!html) html = `<div style="padding:40px;text-align:center;color:var(--text-subdued)"><h3>No results found for "${query}"</h3><p>Try different keywords</p></div>`;
  results.innerHTML = html;
  results.querySelectorAll('.song-item').forEach(el => { el.addEventListener('click', () => playSong(parseInt(el.dataset.songId))); });
}

function searchArtist(name) { document.getElementById('searchInput').value = name; state.searchQuery = name; document.querySelector('[data-view="search"]').click(); performSearch(name, 'all'); }
function searchAlbum(name) { document.getElementById('searchInput').value = name; state.searchQuery = name; document.querySelector('[data-view="search"]').click(); performSearch(name, 'all'); }

function playPlaylistByName(name) {
  const genres = { 'Electronic Essentials':'Electronic', 'Ambient Relaxation':'Ambient', 'Pop Hits':'Pop', 'Classical Vibes':'Classical' };
  const g = genres[name] || '';
  const songs = g ? SONGS.filter(s => s.genre === g) : [];
  if (songs.length) { state.queue = songs.slice(1).map(s => s.id); saveState(); playSong(songs[0].id); renderQueue(); }
}

// ============================================
// QUEUE
// ============================================

function addToQueue(songId) {
  if (state.queue.includes(songId)) { showToast('Already in queue', 'info'); return; }
  state.queue.push(songId); saveState(); renderQueue();
  showToast(`"${(SONGS.find(s => s.id === songId) || {}).title}" added to queue`, 'success');
}

function removeFromQueue(songId) { state.queue = state.queue.filter(id => id !== songId); saveState(); renderQueue(); }

function renderQueue() {
  const container = document.getElementById('queueList');
  const countEl = document.getElementById('queueCount');
  const nowPlaying = getCurrentSong();
  let html = '';
  if (nowPlaying) {
    html += `<div style="margin-bottom:8px;padding:4px"><span style="font-size:.75rem;color:var(--text-subdued);text-transform:uppercase;letter-spacing:1px">Now Playing</span>
      <div class="queue-item" style="cursor:default"><div class="queue-item-cover" style="background:${getCoverStyle(nowPlaying)}"></div>
      <div class="queue-item-info"><div class="queue-item-title" style="color:var(--accent-primary)">${nowPlaying.title}</div><div class="queue-item-artist">${nowPlaying.artist}</div></div></div>`;
  }
  const qs = state.queue.map(id => SONGS.find(s => s.id === id)).filter(Boolean);
  countEl.textContent = `${qs.length} song${qs.length !== 1 ? 's' : ''}`;
  if (qs.length) {
    html += `<div style="margin-top:8px"><span style="font-size:.75rem;color:var(--text-subdued);text-transform:uppercase;letter-spacing:1px">Up Next</span></div>`;
    html += qs.map(song => `
      <div class="queue-item" onclick="playSong(${song.id})">
        <div class="queue-item-cover" style="background:${getCoverStyle(song)}"></div>
        <div class="queue-item-info"><div class="queue-item-title">${song.title}</div><div class="queue-item-artist">${song.artist}</div></div>
        <button class="btn-icon queue-item-remove" onclick="event.stopPropagation();removeFromQueue(${song.id})"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" fill="none"/></svg></button>
      </div>`).join('');
  } else if (nowPlaying) {
    html += `<div style="padding:20px;text-align:center;color:var(--text-subdued);font-size:.85rem">Queue is empty<br>Add songs to play next</div>`;
  } else {
    html += `<div style="padding:20px;text-align:center;color:var(--text-subdued);font-size:.85rem">No song playing</div>`;
  }
  container.innerHTML = html;
}

// ============================================
// LYRICS
// ============================================

function renderLyrics() {
  const container = document.getElementById('lyricsContent');
  const song = getCurrentSong();
  if (!song || !song.lyrics) { container.innerHTML = '<p class="lyrics-placeholder">Select a song to view lyrics</p>'; return; }
  container.innerHTML = song.lyrics.split('\n').map(line => {
    if (line.startsWith('Chorus:')) return `<p class="lyrics-line" style="font-weight:700;margin-top:12px;color:var(--text-primary)">${line}</p>`;
    return `<p class="lyrics-line">${line || '&nbsp;'}</p>`;
  }).join('');
}

// ============================================
// LIBRARY
// ============================================

function renderLibrary() {
  const tab = state.libraryTab || 'songs';
  document.querySelectorAll('.lib-tab').forEach(t => t.classList.toggle('active', t.dataset.lib === tab));
  if (tab === 'songs') renderLibrarySongs();
  else if (tab === 'playlists') renderLibraryPlaylists();
  else if (tab === 'artists') renderLibraryArtists();
}

function renderLibrarySongs() {
  const container = document.getElementById('libraryContent');
  if (state.libraryView === 'grid') {
    container.innerHTML = `<div class="card-grid">${SONGS.map(song => `
      <div class="card" onclick="playSong(${song.id})">
        <div class="card-img" style="background:${getCoverStyle(song)}"><div class="card-play-btn"><svg viewBox="0 0 24 24" width="18" height="18"><polygon points="8 5 19 12 8 19 8 5" fill="currentColor"/></svg></div></div>
        <div class="card-title">${song.title}</div><div class="card-subtitle">${song.artist}</div>
      </div>`).join('')}</div>`;
  } else {
    const list = document.createElement('div'); list.className = 'song-list';
    renderSongList(SONGS, list, { showIndex: true, showAlbum: true });
    container.innerHTML = ''; container.appendChild(list);
  }
}

function renderLibraryPlaylists() {
  const container = document.getElementById('libraryContent');
  if (!state.playlists.length) {
    container.innerHTML = `<div style="padding:40px;text-align:center;color:var(--text-subdued)"><h3>No playlists yet</h3><p style="margin-top:8px">Create your first playlist to start organizing your music</p><button class="btn-primary" style="margin-top:16px" onclick="document.getElementById('createPlaylistBtn').click()">Create Playlist</button></div>`;
    return;
  }
  container.innerHTML = `<div class="card-grid">${state.playlists.map(pl => `
    <div class="card" onclick="openPlaylist(${pl.id})">
      <div class="card-img" style="background:${playlistCover(pl)}"><div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:2rem;color:rgba(255,255,255,0.8);font-weight:700">${pl.name[0]}</div><div class="card-play-btn"><svg viewBox="0 0 24 24" width="18" height="18"><polygon points="8 5 19 12 8 19 8 5" fill="currentColor"/></svg></div></div>
      <div class="card-title">${pl.name}</div><div class="card-subtitle">${pl.songs.length} songs</div>
    </div>`).join('')}</div>`;
}

function renderLibraryArtists() {
  const container = document.getElementById('libraryContent');
  container.innerHTML = `<div class="card-grid card-grid-artists">${ARTISTS.map(a => {
    const s = SONGS.find(s => s.artist === a.name);
    return `<div class="card" onclick="searchArtist('${a.name}')">
      <div class="card-img rounded" style="background:${songCover(s)}"><div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:2.5rem;color:#fff;font-weight:700">${a.name[0]}</div><div class="card-play-btn"><svg viewBox="0 0 24 24" width="18" height="18"><polygon points="8 5 19 12 8 19 8 5" fill="currentColor"/></svg></div></div>
      <div class="card-title" style="text-align:center">${a.name}</div>
      <div class="card-subtitle" style="text-align:center">Artist</div>
    </div>`;
  }).join('')}</div>`;
}

// ============================================
// THEME
// ============================================

function setTheme(theme) { state.theme = theme; document.documentElement.setAttribute('data-theme', theme); saveState(); }
function toggleTheme() { setTheme(state.theme === 'dark' ? 'light' : 'dark'); }

// ============================================
// VISUALIZER
// ============================================

let visualizerRunning = false;
let visualizerAnimId = null;

function toggleVisualizer() {
  const overlay = document.getElementById('visualizerOverlay');
  if (overlay.classList.contains('show')) closeVisualizer(); else openVisualizer();
}

function openVisualizer() { document.getElementById('visualizerOverlay').classList.add('show'); visualizerRunning = true; startVisualizer(); }

function closeVisualizer() { document.getElementById('visualizerOverlay').classList.remove('show'); visualizerRunning = false; if (visualizerAnimId) { cancelAnimationFrame(visualizerAnimId); visualizerAnimId = null; } }

function startVisualizer() {
  const canvas = document.getElementById('visualizerCanvas');
  const ctx = canvas.getContext('2d');
  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  resize(); window.addEventListener('resize', resize);
  const bars = 64;
  const colors = ['#FF6B6B', '#FF8E8E', '#FFB347', '#E55A5A', '#FF9F9F'];

  function draw() {
    if (!visualizerRunning) return;
    visualizerAnimId = requestAnimationFrame(draw);
    const data = audio.getAnalyserData();
    ctx.fillStyle = 'rgba(0,0,0,0.92)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (!data) {
      const w = canvas.width / bars;
      for (let i = 0; i < bars; i++) {
        const h = (Math.sin(Date.now() / 1000 + i * 0.5) * 0.3 + 0.5) * canvas.height * 0.3;
        ctx.fillStyle = colors[i % colors.length];
        ctx.globalAlpha = 0.3;
        ctx.fillRect(i * w + 1, canvas.height / 2 - h / 2, w - 2, h);
        ctx.globalAlpha = 1;
      }
      return;
    }

    const w = canvas.width / bars;
    const cx = canvas.width / 2, cy = canvas.height / 2;
    const maxRadius = Math.min(canvas.width, canvas.height) * 0.35;

    for (let i = 0; i < bars; i++) {
      const val = data[Math.floor(i * data.length / bars)] / 256;
      const angle = (i / bars) * Math.PI * 2;
      const radius = maxRadius * (0.3 + val * 0.7);
      const x1 = cx + Math.cos(angle) * maxRadius * 0.3;
      const y1 = cy + Math.sin(angle) * maxRadius * 0.3;
      const x2 = cx + Math.cos(angle) * radius;
      const y2 = cy + Math.sin(angle) * radius;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
      ctx.strokeStyle = colors[i % colors.length];
      ctx.lineWidth = 3;
      ctx.globalAlpha = 0.6 + val * 0.4;
      ctx.stroke();

      const barH = val * (canvas.height / 256) * 4;
      ctx.fillStyle = colors[i % colors.length];
      ctx.globalAlpha = 0.7;
      ctx.fillRect(i * w + 1, canvas.height - barH, w - 2, barH);
      ctx.globalAlpha = 0.3;
      ctx.fillRect(i * w + 1, 0, w - 2, barH);
      ctx.globalAlpha = 1;
    }

    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxRadius * 0.4);
    const avg = Array.from(data).reduce((a, b) => a + b, 0) / data.length / 256;
    grad.addColorStop(0, `rgba(255, 107, 107, ${avg * 0.3})`);
    grad.addColorStop(1, 'rgba(255, 107, 107, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

// ============================================
// KEYBOARD
// ============================================

function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    switch (e.code) {
      case 'Space': e.preventDefault(); togglePlay(); break;
      case 'ArrowLeft': e.preventDefault(); prevSong(); break;
      case 'ArrowRight': e.preventDefault(); nextSong(); break;
      case 'KeyM': toggleMute(); break;
      case 'KeyS': state.shuffle = !state.shuffle; saveState(); updatePlayerUI(); break;
      case 'KeyR': toggleRepeat(); break;
      case 'KeyL': toggleVisualizer(); break;
      case 'Escape': closeVisualizer(); closeSidebarMobile(); closeRightPanel(); break;
    }
  });
}

// ============================================
// RESPONSIVE HELPERS
// ============================================

function closeSidebarMobile() { const o = document.querySelector('.sidebar-open-overlay'); if (o) o.remove(); document.getElementById('sidebar').classList.remove('open'); }
function openSidebarMobile() {
  if (window.innerWidth > 768) return;
  const overlay = document.createElement('div'); overlay.className = 'sidebar-open-overlay show'; overlay.onclick = closeSidebarMobile;
  document.body.appendChild(overlay); document.getElementById('sidebar').classList.add('open');
}
function closeRightPanel() { const o = document.querySelector('.right-panel-open-overlay'); if (o) o.remove(); document.getElementById('rightPanel').classList.remove('open'); }
function openRightPanel() {
  if (window.innerWidth > 1100) return;
  const overlay = document.createElement('div'); overlay.className = 'right-panel-open-overlay show'; overlay.onclick = closeRightPanel;
  document.body.appendChild(overlay); document.getElementById('rightPanel').classList.add('open');
}

// ============================================
// PROFILE
// ============================================

function updateProfileUI() {
  document.getElementById('profileNameInput').value = state.username;
  document.getElementById('profileInitials').textContent = state.username[0] || 'M';
  document.getElementById('statSongs').textContent = Object.values(state.songPlayCount).reduce((a, b) => a + b, 0);
  document.getElementById('statFavs').textContent = state.favorites.length;
  document.getElementById('statPlaylists').textContent = state.playlists.length;
}

function saveProfile() {
  const name = document.getElementById('profileNameInput').value.trim();
  if (name) { state.username = name; saveState(); updateProfileUI(); document.getElementById('profileModal').classList.remove('show'); showToast('Profile saved', 'success'); }
}

// ============================================
// EVENTS
// ============================================

function bindEvents() {
  document.querySelectorAll('.nav-item, .mobile-nav-item').forEach(el => { el.addEventListener('click', () => { const v = el.dataset.view; if (v) navigateTo(v); }); });

  const hamburger = document.createElement('button');
  hamburger.className = 'btn-icon hamburger-btn';
  hamburger.setAttribute('aria-label', 'Toggle menu');
  hamburger.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" stroke-width="2" fill="none"/></svg>';
  hamburger.onclick = openSidebarMobile;
  document.body.appendChild(hamburger);

  document.getElementById('playBtn').addEventListener('click', togglePlay);
  document.getElementById('prevBtn').addEventListener('click', prevSong);
  document.getElementById('nextBtn').addEventListener('click', nextSong);
  document.getElementById('shuffleBtn').addEventListener('click', toggleShuffle);
  document.getElementById('repeatBtn').addEventListener('click', toggleRepeat);
  document.getElementById('muteBtn').addEventListener('click', toggleMute);
  document.getElementById('playerFavoriteBtn').addEventListener('click', () => { if (state.currentSongId) toggleFavorite(state.currentSongId); });

  document.getElementById('progressBar').addEventListener('click', (e) => {
    const rect = document.getElementById('progressBar').getBoundingClientRect();
    seekTo(((e.clientX - rect.left) / rect.width) * 100);
  });

  document.querySelector('.volume-slider').addEventListener('click', (e) => {
    const rect = document.querySelector('.volume-slider').getBoundingClientRect();
    setVolume(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
  });

  document.getElementById('visualizerToggle').addEventListener('click', toggleVisualizer);
  document.getElementById('visualizerClose').addEventListener('click', closeVisualizer);

  document.getElementById('lyricsToggle').addEventListener('click', () => {
    if (window.innerWidth <= 1100) openRightPanel(); else document.getElementById('rightPanel').classList.toggle('open');
    document.querySelector('[data-rp="lyrics"]').click();
  });

  document.querySelectorAll('.rp-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.rp-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.rp-content').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(`rp${tab.dataset.rp.charAt(0).toUpperCase() + tab.dataset.rp.slice(1)}`);
      if (target) target.classList.add('active');
    });
  });

  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', debounce(() => { state.searchQuery = searchInput.value; performSearch(searchInput.value, state.searchFilter); }, 200));
  document.getElementById('searchClear').addEventListener('click', () => { searchInput.value = ''; state.searchQuery = ''; performSearch('', state.searchFilter); searchInput.focus(); });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active'); state.searchFilter = btn.dataset.filter;
      performSearch(searchInput.value, state.searchFilter);
    });
  });

  document.querySelectorAll('.lib-tab').forEach(tab => {
    tab.addEventListener('click', () => { state.libraryTab = tab.dataset.lib; saveState(); renderLibrary(); });
  });

  document.getElementById('libraryGridView').addEventListener('click', () => { state.libraryView = 'grid'; document.getElementById('libraryGridView').classList.add('active'); document.getElementById('libraryListView').classList.remove('active'); renderLibrary(); });
  document.getElementById('libraryListView').addEventListener('click', () => { state.libraryView = 'list'; document.getElementById('libraryGridView').classList.remove('active'); document.getElementById('libraryListView').classList.add('active'); renderLibrary(); });

  document.getElementById('createPlaylistBtn').addEventListener('click', () => {
    document.getElementById('playlistNameInput').value = ''; document.getElementById('playlistDescInput').value = '';
    document.getElementById('playlistModal').classList.add('show');
    setTimeout(() => document.getElementById('playlistNameInput').focus(), 100);
  });
  document.getElementById('playlistModalClose').addEventListener('click', () => { document.getElementById('playlistModal').classList.remove('show'); });
  document.getElementById('playlistModalCancel').addEventListener('click', () => { document.getElementById('playlistModal').classList.remove('show'); });
  document.getElementById('playlistModalCreate').addEventListener('click', () => {
    const name = document.getElementById('playlistNameInput').value.trim();
    if (name) { createPlaylist(name, document.getElementById('playlistDescInput').value.trim()); document.getElementById('playlistModal').classList.remove('show'); }
  });

  document.getElementById('playlistBackBtn').addEventListener('click', () => navigateTo('library'));
  document.getElementById('clearRecentBtn').addEventListener('click', () => { state.recentlyPlayed = []; saveState(); renderRecentlyPlayed(); showToast('History cleared', 'info'); });
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);

  document.getElementById('profileAvatar').addEventListener('click', () => { updateProfileUI(); document.getElementById('profileModal').classList.add('show'); });
  document.getElementById('profileModalClose').addEventListener('click', () => { document.getElementById('profileModal').classList.remove('show'); });
  document.getElementById('profileSaveBtn').addEventListener('click', saveProfile);

  document.querySelectorAll('.modal-overlay').forEach(modal => { modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('show'); }); });
  document.getElementById('heroPlayBtn').addEventListener('click', () => { if (SONGS.length) playSong(SONGS[0].id); });
  window.addEventListener('resize', () => { if (window.innerWidth > 768) closeSidebarMobile(); if (window.innerWidth > 1100) closeRightPanel(); });
}

// ============================================
// INIT
// ============================================

function init() {
  loadState();
  setTheme(state.theme);
  audio.init();
  audio.volume = state.muted ? 0 : state.volume;
  updateVolumeUI();

  renderFeaturedPlaylists();
  renderTrendingSongs();
  renderPopularArtists();
  renderRecommendedAlbums();
  renderPlaylistSidebar();
  renderRecentlyPlayed();
  renderFavoritesList();
  renderQueue();
  renderLyrics();
  renderLibrary();

  navigateTo(state.currentView);

  if (state.currentSongId) {
    const song = getCurrentSong();
    if (song) { updatePlayerUI(); updatePlayerProgress(0); }
  }

  bindEvents();
  setupKeyboardShortcuts();
  updateHeroGreeting();

  console.log('🎵 VibeX Music Player initialized');
  console.log(`📀 ${SONGS.length} songs loaded`);
  showToast('Welcome to VibeX! 🎵', 'info', 4000);
}

function updateHeroGreeting() {
  document.querySelector('.hero-title').textContent = 'Hello Friends';
}

document.addEventListener('DOMContentLoaded', init);
