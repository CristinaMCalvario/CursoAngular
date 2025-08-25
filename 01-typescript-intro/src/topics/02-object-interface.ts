
const skills: string[] = ['Bath','Counter','Healing'];

interface Character{
    name: string;
    hp: number;
    skills: string[];
    hometown?: string;
}


const strider: Character = {
    name: 'strider',
    hp: 100,
    skills: ['Bash','Counter']
};

strider.hometown  ='Riverdell';

console.table(strider)

export{};