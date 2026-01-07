const pingPong = (n) => {
    if(n % 3 === 0 && n % 5 === 0) return "PingPong";
    if(n % 3 === 0) return "Ping";
    if(n % 5 === 0) return "Pong";
    return n;
}

for(let i = 1; i <= 20; ++i) {
    console.log(pingPong(i), ",");
}