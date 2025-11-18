import { useState } from 'react';
import { useRoute } from 'wouter';
import ClassroomHeader from '@/components/ClassroomHeader';
import ClassroomSidebar from '@/components/ClassroomSidebar';
import ClassHeader from '@/components/ClassHeader';
import ActivityCard from '@/components/ActivityCard';
import LessonCard from '@/components/LessonCard';
import ChatMessage from '@/components/ChatMessage';
import StudentItem from '@/components/StudentItem';
import ConversationList from '@/components/ConversationList';
import ConversationView from '@/components/ConversationView';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Plus } from 'lucide-react';
import { classData, activities, lessons, chatMessages as initialMessages, students } from '@/data/classData';

interface ConversationMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  isCurrentUser: boolean;
}

interface Conversation {
  id: string;
  personId: string;
  personName: string;
  personAvatar: string;
  personColor: string;
  messages: ConversationMessage[];
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export default function ClassPage() {
  const [, params] = useRoute('/class/:id');
  const [activeTab, setActiveTab] = useState('mural');
  const [messages, setMessages] = useState(initialMessages);
  const [newMessage, setNewMessage] = useState('');
  const [selectedLesson, setSelectedLesson] = useState<typeof lessons[0] | null>(null);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message = {
      id: String(messages.length + 1),
      author: 'Aluno',
      text: newMessage,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      isTeacher: false
    };

    setMessages([...messages, message]);
    setNewMessage('');
    console.log('Message sent:', message);
  };

  const handleStartChat = (student: typeof students[0]) => {
    const existingConversation = conversations.find(c => c.personId === student.id);
    
    if (existingConversation) {
      setSelectedConversationId(existingConversation.id);
      setActiveTab('mensagens');
      return;
    }

    const newConversation: Conversation = {
      id: `conv-${Date.now()}`,
      personId: student.id,
      personName: student.name,
      personAvatar: student.avatar,
      personColor: student.color,
      messages: [],
      lastMessage: 'Sem mensagens',
      lastMessageTime: 'Agora',
      unreadCount: 0
    };

    setConversations([...conversations, newConversation]);
    setSelectedConversationId(newConversation.id);
    setActiveTab('mensagens');
  };

  const handleSendConversationMessage = (text: string) => {
    if (!selectedConversationId) return;

    const updatedConversations = conversations.map(conv => {
      if (conv.id === selectedConversationId) {
        const newMsg: ConversationMessage = {
          id: `msg-${Date.now()}`,
          senderId: 'current-user',
          senderName: 'Você',
          text,
          timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
          isCurrentUser: true
        };

        return {
          ...conv,
          messages: [...conv.messages, newMsg],
          lastMessage: text,
          lastMessageTime: newMsg.timestamp
        };
      }
      return conv;
    });

    setConversations(updatedConversations);
  };

  const selectedConversation = conversations.find(c => c.id === selectedConversationId);

  return (
    <div className="min-h-screen bg-[#F1F3F4]">
      <ClassroomHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <ClassroomSidebar isOpen={sidebarOpen} />
      
      <main className={`pt-16 transition-all duration-300 ${sidebarOpen ? 'ml-60' : 'ml-0'}`}>
        <ClassHeader
          name={classData.name}
          schedule={classData.schedule}
          color={classData.color}
        />

        <div className="bg-white border-b border-[#DADCE0]">
          <div className="max-w-7xl mx-auto md:px-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <div className="overflow-x-auto">
                <TabsList className="bg-transparent border-0 h-auto p-0 w-full justify-start">
                  <TabsTrigger
                    value="mural"
                    data-testid="tab-mural"
                    className="data-[state=active]:border-b-4 data-[state=active]:border-[#1967D2] data-[state=active]:text-[#1967D2] rounded-none bg-transparent px-6 py-3 text-sm font-medium text-[#5F6368] uppercase tracking-wide whitespace-nowrap"
                  >
                    Mural
                  </TabsTrigger>
                  <TabsTrigger
                    value="atividades"
                    data-testid="tab-atividades"
                    className="data-[state=active]:border-b-4 data-[state=active]:border-[#1967D2] data-[state=active]:text-[#1967D2] rounded-none bg-transparent px-6 py-3 text-sm font-medium text-[#5F6368] uppercase tracking-wide whitespace-nowrap"
                  >
                    Atividades
                  </TabsTrigger>
                  <TabsTrigger
                    value="aulas"
                    data-testid="tab-aulas"
                    className="data-[state=active]:border-b-4 data-[state=active]:border-[#1967D2] data-[state=active]:text-[#1967D2] rounded-none bg-transparent px-6 py-3 text-sm font-medium text-[#5F6368] uppercase tracking-wide whitespace-nowrap"
                  >
                    Aulas
                  </TabsTrigger>
                  <TabsTrigger
                    value="mensagens"
                    data-testid="tab-mensagens"
                    className="data-[state=active]:border-b-4 data-[state=active]:border-[#1967D2] data-[state=active]:text-[#1967D2] rounded-none bg-transparent px-6 py-3 text-sm font-medium text-[#5F6368] uppercase tracking-wide whitespace-nowrap"
                  >
                    Mensagens
                  </TabsTrigger>
                  <TabsTrigger
                    value="pessoas"
                    data-testid="tab-pessoas"
                    className="data-[state=active]:border-b-4 data-[state=active]:border-[#1967D2] data-[state=active]:text-[#1967D2] rounded-none bg-transparent px-6 py-3 text-sm font-medium text-[#5F6368] uppercase tracking-wide whitespace-nowrap"
                  >
                    Pessoas
                  </TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="mural" className="mt-0">
                <div className="max-w-3xl mx-auto py-8">
                  <div className="bg-white border border-[#DADCE0] rounded-lg p-6 mb-6">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-10 h-10 bg-[#1967D2] rounded-full flex items-center justify-center text-white font-medium">
                        P
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-[#202124]">{classData.teacher}</h3>
                        <p className="text-sm text-[#5F6368]">postou um novo material: Aula 14</p>
                        <p className="text-xs text-[#5F6368]">19:22</p>
                      </div>
                    </div>
                  </div>

                  {activities.slice(0, 2).map((activity) => (
                    <div key={activity.id} className="mb-4">
                      <ActivityCard {...activity} />
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="atividades" className="mt-0">
                <div className="max-w-3xl mx-auto py-8">
                  <div className="mb-6">
                    <h2 className="text-lg font-medium text-[#202124] mb-2">G2</h2>
                    <div className="space-y-4">
                      {activities.map((activity) => (
                        <ActivityCard key={activity.id} {...activity} />
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="aulas" className="mt-0">
                <div className="max-w-3xl mx-auto py-8">
                  <h2 className="text-lg font-medium text-[#202124] mb-4">Material das Aulas</h2>
                  <div className="space-y-4">
                    {lessons.map((lesson) => (
                      <LessonCard
                        key={lesson.id}
                        {...lesson}
                        onClick={() => setSelectedLesson(lesson)}
                      />
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="mensagens" className="mt-0">
                <div className="max-w-6xl mx-auto py-8">
                  <div className="grid grid-cols-3 gap-6 h-[600px]">
                    <div className="col-span-1 bg-white rounded-lg border border-[#DADCE0] overflow-hidden">
                      <div className="p-4 border-b border-[#DADCE0]">
                        <h2 className="text-lg font-medium text-[#202124]">Conversas</h2>
                      </div>
                      <div className="overflow-y-auto h-[calc(100%-60px)] p-2">
                        <ConversationList
                          conversations={conversations}
                          onSelectConversation={setSelectedConversationId}
                          selectedConversationId={selectedConversationId || undefined}
                        />
                      </div>
                    </div>

                    <div className="col-span-2">
                      {selectedConversation ? (
                        <ConversationView
                          personName={selectedConversation.personName}
                          personAvatar={selectedConversation.personAvatar}
                          personColor={selectedConversation.personColor}
                          messages={selectedConversation.messages}
                          onSendMessage={handleSendConversationMessage}
                        />
                      ) : (
                        <div className="bg-white rounded-lg border border-[#DADCE0] h-full flex items-center justify-center">
                          <p className="text-[#5F6368] text-sm">
                            Selecione uma conversa ou inicie uma nova na aba "Pessoas"
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="pessoas" className="mt-0">
                <div className="max-w-3xl mx-auto py-8">
                  <div className="mb-8">
                    <h2 className="text-lg font-medium text-[#1967D2] mb-4">Professores</h2>
                    <div className="space-y-2">
                      {students.slice(0, 2).map((student) => (
                        <StudentItem
                          key={student.id}
                          {...student}
                          isTeacher
                          onStartChat={() => handleStartChat(student)}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-medium text-[#1967D2]">Colegas de turma</h2>
                      <span className="text-sm text-[#5F6368]">30 estudantes</span>
                    </div>
                    <div className="space-y-2">
                      {students.slice(2).map((student) => (
                        <StudentItem
                          key={student.id}
                          {...student}
                          onStartChat={() => handleStartChat(student)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        <div className="fixed bottom-6 right-6">
          <Button
            data-testid="button-chat"
            onClick={() => setActiveTab('chat')}
            className="rounded-full w-14 h-14 bg-[#1967D2] hover:bg-[#1557B0] shadow-lg"
            size="icon"
          >
            <Plus className="w-6 h-6" />
          </Button>
        </div>

        <Dialog open={activeTab === 'chat'} onOpenChange={(open) => !open && setActiveTab('mural')}>
          <DialogContent className="max-w-2xl max-h-[80vh] flex flex-col" data-testid="dialog-chat">
            <DialogHeader>
              <DialogTitle>Chat da Turma</DialogTitle>
            </DialogHeader>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {messages.map((message) => (
                <ChatMessage key={message.id} {...message} />
              ))}
            </div>

            <div className="border-t pt-4 flex gap-2">
              <Input
                data-testid="input-message"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Digite sua mensagem..."
                className="flex-1"
              />
              <Button
                data-testid="button-send"
                onClick={handleSendMessage}
                size="icon"
                className="bg-[#1967D2] hover:bg-[#1557B0]"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={!!selectedLesson} onOpenChange={() => setSelectedLesson(null)}>
          <DialogContent className="max-w-2xl" data-testid="dialog-lesson">
            <DialogHeader>
              <DialogTitle>{selectedLesson?.title}</DialogTitle>
            </DialogHeader>
            <div className="py-4">
              <p className="text-sm text-[#5F6368] mb-4">{selectedLesson?.description}</p>
              <div className="bg-[#F1F3F4] rounded-lg p-4">
                {selectedLesson?.type === 'pdf' ? (
                  <p className="text-sm text-[#202124]">📄 {selectedLesson.content}</p>
                ) : (
                  <p className="text-sm text-[#202124]">{selectedLesson?.content}</p>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
