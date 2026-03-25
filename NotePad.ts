interface NotePad{
    title: string;
    description: string;
    dueDate: number;
    priority: number;
}

class NotePad {
    constructor(title: string,description: string, dueDate: number, priority: number){
        this.title = title;
        this.description = description
        this.dueDate = dueDate
        this.priority = priority
    }

}

export {NotePad}