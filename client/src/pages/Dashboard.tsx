import { useState } from 'react';
import ClassroomHeader from '@/components/ClassroomHeader';
import ClassroomSidebar from '@/components/ClassroomSidebar';
import ClassCard from '@/components/ClassCard';
import ActivityCard from '@/components/ActivityCard';
import { classData, activities } from '@/data/classData';

export default function Dashboard() {
  const [studentName] = useState('Aluno Demo');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[#F1F3F4]">
      <ClassroomHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <ClassroomSidebar isOpen={sidebarOpen} />
      
      <main className={`pt-16 transition-all duration-300 ${sidebarOpen ? 'ml-60' : 'ml-0'}`}>
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-3xl text-[#202124] font-normal mb-8" data-testid="text-greeting">
            Olá, {studentName}
          </h1>

          <section className="mb-8">
            <h2 className="text-xl text-[#202124] font-medium mb-4">Suas turmas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ClassCard
                id={classData.id}
                name={classData.name}
                teacher={classData.teacher}
                color={classData.color}
              />
            </div>
          </section>

          <section>
            <h2 className="text-xl text-[#202124] font-medium mb-4">Atividades recentes</h2>
            <div className="space-y-4 max-w-3xl">
              {activities.slice(0, 2).map((activity) => (
                <ActivityCard
                  key={activity.id}
                  {...activity}
                />
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
