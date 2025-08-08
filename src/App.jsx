import './App.css'

const Navbar = () => {
  return (
    <div className='navbar'>
      <h1>Amir Elhelw!</h1>
    </div>
  )
}

const Confetti = ({top, left}) => {
  return (
    <img
      className='confetti'
      src='confetti-looping.gif' 
      style={{
        top: `${top}%`,
        left: `${left}%`,
      }}
    />
  )
}

const AllConfetti = () => {
  const confettiElements = [];
  const rows = 5;
  const cols = 8;
  let count = 0;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if ((row + col) % 2 === 0 && count < 20) {
        const top = (row / (rows - 1)) * 100 + Math.floor(Math.random() * 21) - 20;
        const left = (col / (cols - 1)) * 100 + Math.floor(Math.random() * 21) - 20;
        confettiElements.push(<Confetti key={`${row}-${col}`} top={top} left={left} />);
        count++;
      }
    }
  }

  return <>{confettiElements}</>;
}

function App() {

  return (
    <>
      <Navbar />
      <h2 style={{marginTop: '25vh'}}>Financier Extraordinaire</h2>
      <img className='amir-happy-pic' src='amir-happy.png' width={'100%'}/>
      <AllConfetti />

      <h2 style={{marginBottom: '25%'}}>My Experience:</h2>
      <h3>Where it all started</h3>
      <h2>The Milford Diner</h2>
      <img className='logo' src='milford_diner.jpg' width={250}/>
      <p>I was a cashier, host, and the head waiter!</p>
      <p>Serving milkshakes with a smile!</p>
      <p>(Only the milkiest!)</p>
      <br /><br /><br />
      <h3>Then:</h3>
      <img className='logo' src='hallneighborhoodhouse.png' width={250}/>
      <p>I was a teaching assistant</p>
      <p>Let's just say those kids were safe, healthy, and well-educated. All thanks to yours truly</p>
      <br /><br /><br />
      <h3>Next:</h3>
      <img className='logo' src='neu.png' width={250}/>
      <p>#intern for the #honorsoffice</p>
      <p>I handled the financial budget for events 'n' spending 'n' such using Excel<br/>(yeah, kinda goated)</p>
      <br /><br /><br />
      <h2>Then I made it to the big boys:</h2><br/>
      <img className='logo' src='bbh.png' width={250}/>
      <p>Investment Tax Associate</p>
      <p>I assembled the frick out of those tax estimate packages</p>
      <br /><br /><br /><br /><br />
      <h2>And in case you thought I couldn't get any browner:</h2>
      <img className='logo' src='brown_advisory.png' width={250}/>
      <p>Strategic Advisory Co-op</p>
      <p>• Applied knowledge of diverse trust structures and estate planning strategies to assist complex ultra high-net-worth families in achieving financial and legacy planning objectives<br/>
         • Produced detailed estate plan diagrams to visualize complex wealth transfer strategies and highlight potential generational tax implications for ultra high-net-worth individuals and families<br/>
         • Built detailed balance sheets and financial plans highlighting asset distribution, liquidity analysis, and legacy planning solutions to guide client advisory and estate planning discussions<br/>
         • Automated the development of a key estate plan diagram utilizing python and artificial intelligence, which saved an average of 3-5 hours of work per client relationship<br/>
         • Created firmwide presentations and visualizations on current topics including major tax and legislative updates that impacted our clients, highlighting their implications for the wealth management landscape
      </p>
      <br/>
      <h2>Why you should hire me:</h2><br/><br/>
      <h3>I'll fight for you</h3>
      <img style={{marginBottom: '20vh'}} src='amir-sword.png' width={250}/><br/><br/>
      <h3>I'm drippy as freaaakkkk</h3>
      <img style={{marginBottom: '20vh'}} src='amir-fit.png' width={250}/><br/><br/>
      <h3>If you don't hire me, then I'm gonna getcha</h3>
      <img style={{marginBottom: '20vh'}} src='amir-scary.png' width={300}/><br/><br/>
      <h3>PLEASE PLEASE PLEASE PLEASE PLEASE PLEASE</h3>
      <h3 style={{marginBottom: '30vh', zIndex: 100}}>Add me on LinkedIn: <a style={{position: 'relative', color: 'black'}} href='https://www.linkedin.com/in/amir-elhelw/' target='_blank'>https://www.linkedin.com/in/amir-elhelw/</a></h3>
      <p>© 2025 Amir Elhelw</p>
    </>
  )
}

export default App
