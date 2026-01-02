export default function GameOver({winner, onRestart}){
    console.log(winner);
    
    return <div id="game-over">
        <h1>Game Over</h1>
       {winner &&  <p>{winner} won!</p>}
       {!winner && <p>It&apos;s draw</p>}
        <p>
            <button onClick={onRestart}>Rematch</button>
        </p>
    </div>
}