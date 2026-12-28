const rooms=['Studio A','Control room','Director’s office','Fire stairs']
const cast=[
 ['June Vale','The singer','You hear me on the radio, you figure I’m six feet tall. Then I walk into a room and everybody offers me a cushion.',
 'Ray was my husband. The papers still think he’s a bachelor. He liked his listeners to have a little hope.',
 'At nine forty-two? Alone in my dressing room. Never went near Studio B tonight.'],
 ['Frank Moss','The engineer','If you’re going to smoke, do it away from the reels. I can get blood off the floor. Smoke gets into everything.',
 'Ray wanted a list of every payment we made on the flood appeal. I gave it to him yesterday. What do I look like, a banker?',
 'I ran the desk from nine thirty till ten. Ray was live for the whole bulletin. I had my hand on his fader.'],
 ['Edwin Pike','The director','A man is dead and the sponsors want to know whether we can still deliver the ten o’clock weather.',
 'I gave Ray his first microphone. He repaid me with a weekly threat to take his audience across town.',
 'From nine forty until a quarter to ten I was on the telephone here. My pistol was locked in the safe, same as always.'],
 ['Ada Cross','The producer','I’ve got six minutes of silence to account for and a dead man who used to fill it for me.',
 'I wrote the words. Ray put the pauses in. Somehow it was his face they painted on the buses.',
 'The official log says I was upstairs supervising a live bulletin. I signed it. That’s my statement.']
]
// Each discovery has a physical location and a separate case-file entry.
const items={
 mic:['Studio microphone','The plug is lying on the carpet. A coil of dust inside the socket, except for one bright scrape. Somebody pulled the cable out recently.'],
 script:['Anniversary script','“On June 14, 1936, we went on the air for the first time.” Ray crossed out the next line. In the margin he wrote, “Tonight, name the man behind North Pier.”'],
 gun:['Pike’s pistol','The serial matches Edwin Pike’s registered .32. One spent cartridge. The grip has been wiped clean. A property tag still hangs from the trigger guard.'],
 reel:['Rehearsal reel','Three practice takes of tonight’s bulletin, cut this afternoon. Ray always rehearses the opening line. A broken piano key gives each take a different cue.'],
 desk:['Timer switch','An electric clock can start the tape deck without an operator. Its two pegs are set for 9:40 and 9:46. The switch is still in AUTO.'],
 air:['Off-air recording','The station monitor records what listeners actually heard. At 9:43 Ray introduces the flood appeal over a piano cue. The coroner puts his death before then.'],
 phone:['Exchange slip','The night operator connected Pike to the mayor at 9:40. She heard the two arguing continuously until 9:45, including when a bang came down a second line.'],
 blotter:['Blotter impression','A pencil rubbed across the desk pad lifts a note. “Eddie, you keep forgetting the combination. Our first broadcast. Month, then day. Four figures.”'],
 latch:['Door tally','The fire door opens directly from the landing into Studio A. A clockwork punch stamped two openings, 9:41 and 9:43. The closer shuts it behind you.'],
 water:['Wet heel print','The cleaner spilled her bucket at 9:39. A single set of prints goes to the studio and back up towards the control room. A triangular bite is missing from the left heel.'],
 stub:['Studio B stub','A carbon copy from the downstairs disc cutter. “Private audition. June Vale. Accompanist A. Cross. 9:38–9:47.” Somebody tore it up in a hurry.'],
 time:['Operator’s statement','“At 9:42 exactly Ray asked me to put him through to the police. I heard a shot and the receiver hit the desk. He never spoke again.” The operator timed it against the exchange clock.'],
 match:['Identical take','The 9:43 broadcast repeats the exact damaged piano cue, breath and cough from rehearsal take B. The voice on the air was on tape.'],
 money:['Cancelled cheques','The safe holds twelve cheques from the flood appeal to North Pier Sound. The bank’s attached mandate lists its sole owner as Frank Moss. No goods were delivered. Total missing, $18,400.'],
 june:['Audition disc','Nine continuous minutes of June singing in Studio B downstairs. The wall clock chimes the quarter hour during the last verse. Ada’s voice counts June back in after a mistake at 9:42.'],
 frank:['Split heel','Moss put his feet up on the desk. A triangular piece is missing from the left heel. A fleck of the cleaner’s blue floor wax is still wet inside the notch.'],
 edwin:['Missing weapon report','Pike reported his gun missing at 8:10 tonight. A patrolman took the report in person. The gun had been sitting in an unlocked drawer.'],
 ada:['Studio B master','Ada gives you the uncut audition master. June sings while Ada plays continuously through 9:42. The disc cutter stamps the time into the lead groove. Neither woman could have reached Studio A.']
}
const spots=[
 [['mic',42,51],['script',19,82],['gun',81,89]],
 [['reel',17,39],['desk',52,69],['air',92,76]],
 [['phone',68,75],['blotter',37,76],['safe',91,48]],
 [['latch',19,51],['water',52,91],['stub',76,73]]
]
const rebuttals=[
 ['stub','june','Fine. I was cutting a test for a station in Chicago. Ray would have killed the deal if he knew. Ada played for me. Listen to the acetate if you like. You’ll hear me miss the same damned note twice.'],
 ['match','frank','All right, I ran the rehearsal. Ray asked for six minutes off the air. Said he had a call to make. I went out for a smoke. There’s no law against that.'],
 ['gun','edwin','I told the police it was missing. Ask the patrolman. I told the board it was locked away because I’d rather keep my job. God help me, I still would.'],
 ['match','ada','I signed the log before dinner. I was downstairs with June, making a record behind Pike’s back. If you have to put that in your report, at least spell my name right.']
]
const theories=[
 ['Who fired the shot?',cast.map(a=>a[0]),1],
 ['When was Ray killed?',['9:38','9:40','9:42','9:46'],2],
 ['What put his voice on air afterwards?',['A live relay from Studio B','An actor at the microphone','A delayed telephone feed','A rehearsal on a timer'],3],
 ['What was Ray about to expose?',['The stolen relief money','An undisclosed marriage','A rival station’s audition','An illegal arms deal'],0],
 ['What places the killer at the door?',['The gun registration','The damaged heel','The missing studio plug','The signed log'],1]
]

// Image coordinates in the two-by-two evidence plates. The print has its own negative.
const exhibits={
 mic:[0,0,'The cable’s loose. Fresh scrape in the socket.'],
 script:[0,1,'The station’s first broadcast. Ray circled back to one name in the margin.'],
 gun:[0,2,'Pike’s .32. One spent casing, and the grip wiped clean.'],
 safe:[0,3,''],
 reel:[1,0,'Three takes of the bulletin. Listen to the piano before Ray comes in.'],
 desk:[1,1,'Six minutes on automatic. The engineer could walk away.'],
 air:[1,2,'The broadcast as the city heard it. Ray’s voice at 9:43.'],
 phone:[1,3,'The operator heard Pike arguing with the mayor right through the shot.'],
 blotter:[2,0,'A pencil brings up the impression. Four digits for Pike’s safe.'],
 latch:[2,1,'Two trips through the studio door. The shot falls right between them.'],
 water:[2,2,'One set of tracks up to control and back. Look at that missing wedge.'],
 stub:[2,3,'Someone tore up the carbon copy of a private audition.'],
 money:[3,0,'Twelve cheques for $18,400. The bank names Frank Moss as North Pier’s sole owner.'],
 june:[3,1,'June kept singing. Ada counted her back in at 9:42.'],
 ada:[3,1,'Nine minutes of music, cut straight to disc. Both women are on it.'],
 frank:[3,2,'A chipped heel. Blue floor wax still wet inside the notch.'],
 edwin:[3,3,'Pike reported his gun missing long before the shooting.']
}
