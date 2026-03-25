import {NotePad} from "./NotePad.ts"

class ListOfNotes {
    public list: NotePad[]

    constructor(){
        this.list = []
    }
    /*  
        parameters: Note: NotePad
        return: list of class NotePad
    */
    deleteNote(Note: NotePad){
        this.list = new DeleteNoteFromList(Note).delete(this.list)
        return this.list
    }   
    /*  
        parameters: Note: NotePad
        return: list of class NotePad
    */
    addNote(Note: NotePad){
        this.list = new AddNoteFromList(Note).add(this.list)
        return this.list
    }
    /*  
        parameters: void
        return: void
    */
    readDueDate(){
        new ReadNotes().readFromDueData(this.list)
    }
    /*  
        parameters: void
        return: void
    */
    readPriority(){
        new ReadNotes().readFromPriority(this.list)
    }
}

class DeleteNoteFromList{
    public Item: NotePad

    constructor(target: NotePad){
        this.Item = target
    }

    /*  
        parameters: list of class NotePad 
        return: list of class NotePad
    */
    delete(list: NotePad[]): NotePad[]{
        return list.filter(item => item.title != this.Item.title)
    }
}

class AddNoteFromList{
    public Item: NotePad

    constructor(target: NotePad){
        this.Item = target
    }

    /*
        parameters: list of class NotePad
        return: list of class NotePad 
    */
    add(list: NotePad[]): NotePad[]{
        return [...list,this.Item]
    }
}

class ReadNotes {
    /*  
        parameters: list of class NotePad 
        return: void 
    */
    readFromPriority(list:NotePad[]): void{
        list.sort((a,b)=> a.priority - b.priority)
        list.forEach(item => console.log(item))
    }

    /*  
        parameters: list of class NotePad 
        return: void 
    */
    readFromDueData(list:NotePad[]): void{
        list.sort((a,b)=> a.dueDate - b.dueDate)
        list.forEach(item => console.log(item))
    }
}

const Note = new NotePad('Groceries','milk and butter', 3, 6);
const Note2 = new NotePad('Gym','threadmeal', 2, 5);
const NoteList = new ListOfNotes();
NoteList.addNote(Note)
NoteList.addNote(Note2)
NoteList.readPriority()