export const calculateStats = (
    typed : string,
    prompt : string,
    timeSeconds : number
) => {
    const wordsTyped = typed.trim().split(/\s+/).length;
    const wpm = Math.round((wordsTyped / timeSeconds) * 60);

    let correct = 0;
    for(let i=0;i < typed.length;i++){
        if(typed[i] == prompt[i]) 
            correct++;
    }

    const accuracy = Math.round((correct/typed.length) * 100) ;
    return {wpm,accuracy};
}