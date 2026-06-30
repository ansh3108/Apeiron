'use client'

import { useState, useEffect } from 'react'
import ZoomCanvas from '@/components/ZoomCanvas'
import { useAudio } from '@/hooks/useAudio'

export default function Home() {
  const [stratum, setStratum] = useState(0)
  const [cycle, setCycle] = useState(0)
  const [terrarium, setTerrarium] = useState(false)
  const [depthOffset, setDepthOffset] = useState(0)
  const [depth, setDepth] = useState(0)
  const [awake, setAwake] = useState(false)

  useAudio(depth, stratum)

  useEffect(() => {
    setDepthOffset(Math.floor(Math.random() * 10))
  }, [])

  const stratumNames = [
    'PLANETARY',
    'ECOLOGICAL',
    'BIOLOGICAL',
    'CELLULAR',
    'QUANTUM'
  ]

  const handleSnapshot = () => {
    const seed = Math.random().toString(36).substring(7)
    console.log(`[CARTOGRAPHER] Snapshot saved: Stratum ${stratum}, Cycle ${cycle}, Seed: ${seed}`)
  }

  if (!awake) {
    return (
      <main className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center cursor-pointer" onClick={() => setAwake(true)}>
        <div className="text-center text-white font-mono tracking-widest animate-pulse">
          <h1 className="text-4xl mb-4">APEIRON</h1>
          <p className="text-sm text-gray-400 uppercase">Click anywhere to awaken the simulation</p>
        </div>
      </main>
    )
  }

  return (
    <main className="relative w-full h-screen overflow-hidden bg-black">
      <ZoomCanvas 
        onStratumChange={(s, c) => {
          setStratum(s)
          setCycle(c)
        }} 
        onDepthChange={setDepth}
        terrariumActive={terrarium}
      />
      
      <div className="fixed top-8 left-8 text-white font-mono text-xs pointer-events-none tracking-widest">
        <div className="border-l-2 border-cyan-500 pl-4 bg-black/20 backdrop-blur-md p-4 rounded-r">
          <div className="text-cyan-400 text-[10px] uppercase opacity-70">Current Stratum</div>
          <div className="text-xl font-bold mb-2">{stratumNames[stratum]}</div>
          <div className="flex gap-6 text-gray-400">
            <span>CYCLE: {cycle}</span>
            <span>DEPTH: {stratum * 100 + depthOffset}</span>
          </div>
        </div>
      </div>

      <div className="fixed bottom-8 right-8 flex flex-col gap-3 pointer-events-auto">
        <button 
          onClick={handleSnapshot}
          className="bg-black/40 hover:bg-white/10 border border-white/20 text-white px-6 py-3 rounded-full font-mono text-xs uppercase tracking-wider transition-all backdrop-blur-md"
        >
          Capture State
        </button>
        <button 
          onClick={() => setTerrarium(!terrarium)}
          className={`${terrarium ? 'bg-pink-500/20 border-pink-500 text-pink-400' : 'bg-black/40 border-white/20'} border text-white px-6 py-3 rounded-full font-mono text-xs uppercase tracking-wider transition-all backdrop-blur-md`}
        >
          {terrarium ? 'Disengage Terrarium' : 'Engage Terrarium'}
        </button>
      </div>
      
      <div className="fixed top-8 right-8 text-white/30 font-mono text-[10px] pointer-events-none text-right">
        APEIRON ENGINE v1.0<br/>
        INFINITE SPATIAL DEPTH
      </div>
    </main>
  )
}

// [HT_AUTO] If you only say one prayer in a day make it Thank You.
// [HT_AUTO] He who understands humanity seeks solitude.
// [HT_AUTO] The word of God is the medicine of the heart.
// [HT_AUTO] Wars Are Caused By Undefended Wealth.
// [HT_AUTO] Miracles Do Not, In Fact, Break The Laws Of Nature.
// [HT_AUTO] I hated every minute of training, but I said, “Don't quit. Suffer now and live the rest of your life as a champion.”
// [HT_AUTO] Allah will help him who moves in the way of Allah.
// [HT_AUTO] Try as much as you can to mention death. For if you were having hard times in your life, then it would give you more hope and would ease things for you. And if you were having abundant affluence of living in luxury, then it would make it less luxurious.
// [HT_AUTO] You're not going to enjoy every minute of the journey, but the success you'll find at the end will make it all worth it.
// [HT_AUTO] The worst man is the one who sees himself as the best.
// [HT_AUTO] I Never Did A Day'S Work In My Life. It Was All Fun.
// [HT_AUTO] Beware Of Little Expenses. A Small Leak Will Sink A Great Ship.
// [HT_AUTO] A Life Of Leisure And A Life Of Laziness Are Two Things. There Will Be Sleeping Enough In The Grave.
// [HT_AUTO] Do not be misled by hearing of anyone's reputation.
// [HT_AUTO] Courage Is What It Takes To Stand Up And Speak; Courage Is Also What It Takes To Sit Down And Listen.
// [HT_AUTO] If You Come To Fame Not Understanding Who You Are, It Will Define Who You Are.
// [HT_AUTO] People of the world don't look at themselves, and so they blame one another.
// [HT_AUTO] Many A Good Hanging Prevents A Bad Marriage.
// [HT_AUTO] Reality Is Merely An Illusion, Albeit A Very Persistent One.
// [HT_AUTO] The best brains of the nation may be found on the last benches of the classroom.
// [HT_AUTO] My soul is from elsewhere, I'm sure of that, and I intend to end up there.
// [HT_AUTO] Drag Your Thoughts Away From Your Troubles... By The Ears, By The Heels, Or Any Other Way You Can Manage It.
// [HT_AUTO] There's nothing stressful about turning 50 except people reminding you about it.
// [HT_AUTO] Love Is Blind; Friendship Closes Its Eyes.
// [HT_AUTO] By Failing To Prepare, You Are Preparing To Fail.
// [HT_AUTO] If Past History Was All There Was To The Game, The Richest People Would Be Librarians.
// [HT_AUTO] Mickey Mouse Is, To Me, A Symbol Of Independence. He Was A Means To An End.
// [HT_AUTO] Life is a gamble. You can get hurt, but people die in plane crashes, lose their arms and legs in car accidents; people die every day. Same with fighters: some die, some get hurt, some go on. You just don't let yourself believe it will happen to you.
// [HT_AUTO] Follow the way of life, which the Holy Prophet has shown you, for verily that is the right path.
// [HT_AUTO] The person I like most is the one who points out my defects.
// [HT_AUTO] Wisdom is like the rain. Its source is limitless, but it comes down according to the season.
// [HT_AUTO] It'S Hard To Be Humble, When You'Re As Great As I Am.
// [HT_AUTO] Money and riches don't mean nothing to me. I don't care nothing about being no rich individual. I'm not living for glory or for fame; all this is doomed for destruction. You got it today, tomorrow it's gone. I got bigger things on my mind than that. I got Islam on my mind.
// [HT_AUTO] Courage Is Grace Under Pressure.
// [HT_AUTO] If you expect the blessings of God, be kind to His people.
// [HT_AUTO] There Has Never Yet Been A Man In Our History Who Led A Life Of Ease Whose Name Is Worth Remembering.
// [HT_AUTO] To make one good action succeed another, is the perfection of goodness.
// [HT_AUTO] I Like A Man Who Grins When He Fights.
// [HT_AUTO] You Can'T Deny Laughter; When It Comes, It Plops Down In Your Favorite Chair And Stays As Long As It Wants.
// [HT_AUTO] In Order To Be An Immaculate Member Of A Flock Of Sheep, One Must Above All Be A Sheep Oneself.
// [HT_AUTO] Drag Your Thoughts Away From Your Troubles... By The Ears, By The Heels, Or Any Other Way You Can Manage It.
// [HT_AUTO] The End Of Life Is To Be Like God, And The Soul Following God Will Be Like Him.
// [HT_AUTO] Piety is the most solid goodness, and the vilest of what is evil is vice.
// [HT_AUTO] In the matter of justice, all should be equal in your eyes.
// [HT_AUTO] I run on the road long before I dance under the lights.
// [HT_AUTO] Climbing to the top demands strength, whether it is to the top of Mount Everest or to the top of your career.
// [HT_AUTO] Listen with ears of tolerance! See through the eyes of compassion! Speak with the language of love.
// [HT_AUTO] Civilization Is The Limitless Multiplication Of Unnecessary Necessities.
// [HT_AUTO] Lord, Lord, How Subject We Old Men Are To This Vice Of Lying!
// [HT_AUTO] Let silence take you to the core of life.
// [HT_AUTO] Follow the way of life, which the Holy Prophet has shown you, for verily that is the right path.
// [HT_AUTO] If you are greeted then return the greetings more warmly. If you are favored, then repay the obligation manifold; but he who takes the initiative will always excel in merit.
// [HT_AUTO] To Give Victory To The Right, Not Bloody Bullets, But Peaceful Ballots Only, Are Necessary.
// [HT_AUTO] All My Life Through, The New Sights Of Nature Made Me Rejoice Like A Child.
// [HT_AUTO] Building capacity dissolves differences. It irons out inequalities.
// [HT_AUTO] Hold yourselves accountable before you are held accountable.
// [HT_AUTO] The art of knowing is knowing what to ignore.
// [HT_AUTO] I Was Not Created To Be Occupied By Eating Delicious Foods Like Tied Up Cattle.
// [HT_AUTO] No one starts out on top. You have to work your way up.
// [HT_AUTO] You Are Responsible For Your Life. You Can'T Keep Blaming Somebody Else For Your Dysfunction. Life Is Really About Moving On.
// [HT_AUTO] Success Is A Personal Standard, Reaching For The Highest That Is In Us, Becoming All That We Can Be.
// [HT_AUTO] A girl is a good deed and a boy is a bounty. Good deeds are rewarded while people are held accountable for bounties.
// [HT_AUTO] If an ignorant person is attracted by the things of the world, that is bad. But if a learned person is thus attracted, it is worse.
// [HT_AUTO] If You Judge People, You Have No Time To Love Them.
// [HT_AUTO] A Riot Is The Language Of The Unheard.
// [HT_AUTO] Never Do Anything Against Conscience Even If The State Demands It.
// [HT_AUTO] There Is No Labor A Person Does That Is Undignified; If They Do It Right.
// [HT_AUTO] If you love someone, you are always joined with them - in joy, in absence, in solitude, in strife.
// [HT_AUTO] Success Is Dependent Upon The Glands - Sweat Glands.
// [HT_AUTO] Faith Is Permitting Ourselves To Be Seized By The Things We Do Not See.
// [HT_AUTO] There is greatness in the fear of God, contentment in faith of God, and honour in humility.
// [HT_AUTO] We Must Be Global Christians With A Global Vision Because Our God Is A Global God.
// [HT_AUTO] If You Can'T Make It Good,