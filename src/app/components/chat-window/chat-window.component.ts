import { Component } from '@angular/core';
import { ChatService } from '../../chat.service';

@Component({
  selector: 'app-chat-window',
  templateUrl: './chat-window.component.html',
  styleUrls: ['./chat-window.component.css']
})
export class ChatWindowComponent {
  messages: any[] = []
  input = ''
  applicantId = ''

  constructor(private chat: ChatService) {}

  send(){
    if(!this.input) return
    const userMsg = {role:'user', text: this.input}
    this.messages.push(userMsg)
    const payload = { query: this.input, user: { applicant_id: this.applicantId } }
    this.chat.askAgent(payload).subscribe((res:any)=>{
      if(res && res.result){
        this.messages.push({role:'bot', text: res.result.message})
      }
    }, err => {
      this.messages.push({role:'bot', text: 'Error contacting server'})
    })
    this.input = ''
  }
}
