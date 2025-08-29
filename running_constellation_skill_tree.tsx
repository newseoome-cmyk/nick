import React, { useState, useCallback, useMemo } from 'react';
import { Star, Camera, BookOpen, Dumbbell, Heart, Briefcase, Palette, Lock, CheckCircle } from 'lucide-react';

const ConstellationSkillTree = () => {
  const [playerData, setPlayerData] = useState({
    level: 1,
    totalExp: 0,
    completedSkills: [],
    activeQuests: [],
    skillProgress: {}
  });

  const [selectedSkill, setSelectedSkill] = useState(null);
  const [showQuestModal, setShowQuestModal] = useState(false);
  const [questData, setQuestData] = useState({ photo: '', reflection: '' });

  // Memoize constellation data to prevent unnecessary re-renders
  const constellations = useMemo(() => ({
    warrior: {
      name: "นักรบแห่งพลัง",
      icon: Dumbbell,
      color: "#ff6b6b",
      position: { x: 20, y: 30 },
      skills: [
        {
          id: 'warrior_1',
          name: 'Morning Warrior',
          description: 'ตื่นเช้าเป็นประจำ',
          difficulty: 'Basic',
          expReward: 100,
          duration: '7 วัน',
          quest: 'ตื่นก่อน 7 โมงเช้า 7 วันติดต่อกัน',
          position: { x: 0, y: 0 }
        },
        {
          id: 'warrior_2',
          name: 'Fitness Guardian',
          description: 'ออกกำลังกายสม่ำเสมอ',
          difficulty: 'Medium',
          expReward: 250,
          duration: '14 วัน',
          quest: 'ออกกำลังกาย 30 นาที วันละครั้ง 14 วัน',
          position: { x: -50, y: 80 },
          requires: ['warrior_1']
        },
        {
          id: 'warrior_3',
          name: 'Strength Master',
          description: 'พัฒนาความแข็งแกร่ง',
          difficulty: 'Hard',
          expReward: 500,
          duration: '30 วัน',
          quest: 'ยกน้ำหนัก หรือ Push-up 100 ครั้ง/วัน เป็นเวลา 30 วัน',
          position: { x: 50, y: 80 },
          requires: ['warrior_1']
        },
        {
          id: 'warrior_4',
          name: 'Iron Will',
          description: 'จิตใจแกร่งกล้า',
          difficulty: 'Hardcore',
          expReward: 1000,
          duration: '60 วัน',
          quest: 'ออกกำลังกาย + สมาธิ 21 วัน + งดขนม 60 วัน',
          position: { x: 0, y: 160 },
          requires: ['warrior_2', 'warrior_3']
        }
      ]
    },
    scholar: {
      name: "นักปราชญ์แห่งปัญญา",
      icon: BookOpen,
      color: "#4ecdc4",
      position: { x: 50, y: 20 },
      skills: [
        {
          id: 'scholar_1',
          name: 'Daily Reader',
          description: 'อ่านหนังสือเป็นประจำ',
          difficulty: 'Basic',
          expReward: 100,
          duration: '7 วัน',
          quest: 'อ่านหนังสือ 30 นาที/วัน เป็นเวลา 7 วัน',
          position: { x: 0, y: 0 }
        },
        {
          id: 'scholar_2',
          name: 'Knowledge Seeker',
          description: 'แสวงหาความรู้ใหม่',
          difficulty: 'Medium',
          expReward: 300,
          duration: '21 วัน',
          quest: 'เรียนรู้สิ่งใหม่ 1 ชั่วโมง/วัน เป็นเวลา 21 วัน',
          position: { x: -60, y: 100 },
          requires: ['scholar_1']
        },
        {
          id: 'scholar_3',
          name: 'Wisdom Keeper',
          description: 'ปราชญ์แห่งภูมิปัญญา',
          difficulty: 'Hard',
          expReward: 600,
          duration: '45 วัน',
          quest: 'อ่านหนังสือ 10 เล่ม + เขียนสรุป + แชร์ความรู้',
          position: { x: 60, y: 100 },
          requires: ['scholar_1']
        },
        {
          id: 'scholar_4',
          name: 'Master Sage',
          description: 'อาจารย์แห่งปัญญา',
          difficulty: 'Hardcore',
          expReward: 1200,
          duration: '90 วัน',
          quest: 'สอนผู้อื่น + เขียนบทความ + สร้างคอร์ส',
          position: { x: 0, y: 200 },
          requires: ['scholar_2', 'scholar_3']
        }
      ]
    },
    artist: {
      name: "ศิลปินแห่งความคิดสร้างสรรค์",
      icon: Palette,
      color: "#ff9ff3",
      position: { x: 80, y: 50 },
      skills: [
        {
          id: 'artist_1',
          name: 'Creative Spark',
          description: 'จุดประกายความคิดสร้างสรรค์',
          difficulty: 'Basic',
          expReward: 120,
          duration: '10 วัน',
          quest: 'สร้างผลงานศิลปะ 1 ชิ้น/วัน เป็นเวลา 10 วัน',
          position: { x: 0, y: 0 }
        },
        {
          id: 'artist_2',
          name: 'Artistic Vision',
          description: 'พัฒนาวิสัยทัศน์ศิลปะ',
          difficulty: 'Medium',
          expReward: 350,
          duration: '30 วัน',
          quest: 'สร้างโปรเจค creative 1 โปรเจค ให้เสร็จ',
          position: { x: -40, y: 90 },
          requires: ['artist_1']
        },
        {
          id: 'artist_3',
          name: 'Master Creator',
          description: 'ผู้สร้างสรรค์ระดับมาสเตอร์',
          difficulty: 'Hardcore',
          expReward: 800,
          duration: '60 วัน',
          quest: 'จัดนิทรรศการ หรือ แสดงผลงาน + ขายผลงาน',
          position: { x: 0, y: 180 },
          requires: ['artist_2']
        }
      ]
    },
    social: {
      name: "ผู้นำแห่งสังคม",
      icon: Heart,
      color: "#feca57",
      position: { x: 30, y: 70 },
      skills: [
        {
          id: 'social_1',
          name: 'Friend Maker',
          description: 'สร้างมิตรภาพใหม่',
          difficulty: 'Basic',
          expReward: 150,
          duration: '14 วัน',
          quest: 'ทำความรู้จักคนใหม่ 3 คน ภายใน 14 วัน',
          position: { x: 0, y: 0 }
        },
        {
          id: 'social_2',
          name: 'Community Helper',
          description: 'ช่วยเหลือชุมชน',
          difficulty: 'Medium',
          expReward: 400,
          duration: '21 วัน',
          quest: 'ทำกิจกรรมเพื่อสังคม 21 วัน',
          position: { x: -50, y: 120 },
          requires: ['social_1']
        },
        {
          id: 'social_3',
          name: 'Leader Born',
          description: 'ผู้นำที่เกิดมา',
          difficulty: 'Hard',
          expReward: 700,
          duration: '45 วัน',
          quest: 'นำทีมจัดโปรเจคเพื่อสังคม + มี impact ต่อชุมชน',
          position: { x: 50, y: 120 },
          requires: ['social_1']
        },
        {
          id: 'social_4',
          name: 'Social Master',
          description: 'เซียนสังคม',
          difficulty: 'Hardcore',
          expReward: 1500,
          duration: '90 วัน',
          quest: 'สร้างเครือข่าย 100 คน + mentor คนอื่น',
          position: { x: 0, y: 240 },
          requires: ['social_2', 'social_3']
        }
      ]
    },
    professional: {
      name: "นักสู้แห่งอาชีพ",
      icon: Briefcase,
      color: "#54a0ff",
      position: { x: 70, y: 30 },
      skills: [
        {
          id: 'pro_1',
          name: 'Skill Builder',
          description: 'พัฒนาทักษะอาชีพ',
          difficulty: 'Basic',
          expReward: 200,
          duration: '14 วัน',
          quest: 'เรียนรู้ทักษะใหม่ที่เกี่ยวกับงาน 14 วัน',
          position: { x: 0, y: 0 }
        },
        {
          id: 'pro_2',
          name: 'Career Climber',
          description: 'ก้าวหน้าในอาชีพ',
          difficulty: 'Medium',
          expReward: 450,
          duration: '30 วัน',
          quest: 'ทำโปรเจคพิเศษ + ขอ feedback จากหัวหน้า',
          position: { x: -45, y: 110 },
          requires: ['pro_1']
        },
        {
          id: 'pro_3',
          name: 'Expert Master',
          description: 'ผู้เชี่ยวชาญ',
          difficulty: 'Hardcore',
          expReward: 900,
          duration: '60 วัน',
          quest: 'ได้รับการยอมรับจากวงการ + สอนผู้อื่น',
          position: { x: 0, y: 220 },
          requires: ['pro_2']
        }
      ]
    },
    spiritual: {
      name: "นักบุญแห่งจิตวิญญาณ",
      icon: Star,
      color: "#a55eea",
      position: { x: 40, y: 60 },
      skills: [
        {
          id: 'spirit_1',
          name: 'Inner Peace',
          description: 'ความสงบภายใน',
          difficulty: 'Basic',
          expReward: 180,
          duration: '14 วัน',
          quest: 'สมาธิ 15 นาที/วัน เป็นเวลา 14 วัน',
          position: { x: 0, y: 0 }
        },
        {
          id: 'spirit_2',
          name: 'Mindful Living',
          description: 'ชีวิตแบบมีสติ',
          difficulty: 'Medium',
          expReward: 380,
          duration: '30 วัน',
          quest: 'ปฏิบัติ mindfulness + เขียน gratitude journal',
          position: { x: -55, y: 130 },
          requires: ['spirit_1']
        },
        {
          id: 'spirit_3',
          name: 'Enlightened Soul',
          description: 'วิญญาณที่ตื่นรู้',
          difficulty: 'Hardcore',
          expReward: 1100,
          duration: '100 วัน',
          quest: 'retreat 7 วัน + ช่วยเหลือผู้อื่นโดยไม่หวังผลตอบแทน',
          position: { x: 0, y: 260 },
          requires: ['spirit_2']
        }
      ]
    }
  }), []);

  const getDifficultyColor = useCallback((difficulty) => {
    const colors = {
      'Basic': '#4ade80',
      'Medium': '#fbbf24',
      'Hard': '#f87171',
      'Hardcore': '#a855f7'
    };
    return colors[difficulty] || '#6b7280';
  }, []);

  const isSkillUnlocked = useCallback((skill) => {
    if (!skill.requires) return true;
    return skill.requires.every(req => playerData.completedSkills.includes(req));
  }, [playerData.completedSkills]);

  const isSkillCompleted = useCallback((skillId) => {
    return playerData.completedSkills.includes(skillId);
  }, [playerData.completedSkills]);

  const startQuest = useCallback((skill) => {
    setSelectedSkill(skill);
    setShowQuestModal(true);
  }, []);

  const completeQuest = useCallback(() => {
    if (selectedSkill && questData.photo && questData.reflection) {
      const newPlayerData = {
        ...playerData,
        completedSkills: [...playerData.completedSkills, selectedSkill.id],
        totalExp: playerData.totalExp + selectedSkill.expReward,
        level: Math.floor((playerData.totalExp + selectedSkill.expReward) / 500) + 1
      };
      setPlayerData(newPlayerData);
      setShowQuestModal(false);
      setQuestData({ photo: '', reflection: '' });
      setSelectedSkill(null);
    }
  }, [selectedSkill, questData, playerData]);

  const renderSkillNode = useCallback((skill, constellation) => {
    const isUnlocked = isSkillUnlocked(skill);
    const isCompleted = isSkillCompleted(skill.id);
    const canStart = isUnlocked && !isCompleted;

    const nodeStyles = {
      left: `${skill.position.x + 200}px`,
      top: `${skill.position.y + 100}px`,
      borderColor: isCompleted ? '#fbbf24' : canStart ? constellation.color : '#4b5563',
      backgroundColor: isCompleted ? '#fbbf24' : canStart ? constellation.color : '#374151'
    };

    const handleClick = () => {
      if (canStart) {
        startQuest(skill);
      }
    };

    return (
      <div
        key={skill.id}
        className={`absolute w-16 h-16 rounded-full border-4 flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110 group ${
          isCompleted
            ? 'bg-yellow-400 border-yellow-500 shadow-lg shadow-yellow-400/50'
            : canStart
              ? 'border-4 shadow-lg'
              : 'bg-gray-700 border-gray-600'
        }`}
        style={nodeStyles}
        onClick={handleClick}
      >
        {isCompleted ? (
          <CheckCircle className="w-8 h-8 text-white" />
        ) : canStart ? (
          <constellation.icon className="w-8 h-8 text-white" />
        ) : (
          <Lock className="w-8 h-8 text-gray-400" />
        )}
       
        {/* Skill Info Tooltip */}
        <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white p-3 rounded-lg shadow-xl min-w-64 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
          <div className="font-bold text-lg mb-1">{skill.name}</div>
          <div className="text-sm text-gray-300 mb-2">{skill.description}</div>
          <div className="flex items-center justify-between mb-2">
            <span
              className="px-2 py-1 rounded text-xs font-semibold"
              style={{ backgroundColor: getDifficultyColor(skill.difficulty) }}
            >
              {skill.difficulty}
            </span>
            <span className="text-yellow-400">+{skill.expReward} EXP</span>
          </div>
          <div className="text-xs text-gray-400">
            <div>⏱️ {skill.duration}</div>
            <div className="mt-1">🎯 {skill.quest}</div>
          </div>
        </div>
      </div>
    );
  }, [isSkillUnlocked, isSkillCompleted, startQuest, getDifficultyColor]);

  const renderConnectionLines = useCallback((constellation) => {
    return constellation.skills.map(skill => {
      if (!skill.requires) return null;
      
      return skill.requires.map(reqId => {
        const reqSkill = constellation.skills.find(s => s.id === reqId);
        if (!reqSkill) return null;

        // Fixed calculations for connection lines
        const startX = skill.position.x + 200 + 32;
        const startY = skill.position.y + 100 + 32;
        const endX = reqSkill.position.x + 200 + 32;
        const endY = reqSkill.position.y + 100 + 32;
       
        return (
          <line
            key={`${reqId}-${skill.id}`}
            x1={startX}
            y1={startY}
            x2={endX}
            y2={endY}
            stroke={constellation.color}
            strokeWidth="2"
            strokeDasharray="5,5"
            opacity="0.6"
          />
        );
      });
    });
  }, []);

  const renderConstellation = useCallback((constKey, constellation) => {
    const constellationStyle = {
      left: `${constellation.position.x}%`,
      top: `${constellation.position.y}%`,
      borderColor: constellation.color,
      backgroundColor: `${constellation.color}20`
    };

    return (
      <div key={constKey} className="relative">
        {/* Constellation Center */}
        <div
          className="absolute w-20 h-20 rounded-full border-4 flex flex-col items-center justify-center"
          style={constellationStyle}
        >
          <constellation.icon 
            className="w-8 h-8 mb-1" 
            style={{ color: constellation.color }} 
          />
          <div className="text-xs font-bold text-center text-white">
            {constellation.name}
          </div>
        </div>

        {/* Skills */}
        <div
          className="absolute"
          style={{
            left: `${constellation.position.x}%`,
            top: `${constellation.position.y}%`
          }}
        >
          {constellation.skills.map(skill => renderSkillNode(skill, constellation))}
        </div>

        {/* Connection Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {renderConnectionLines(constellation)}
        </svg>
      </div>
    );
  }, [renderSkillNode, renderConnectionLines]);

  const handleFileChange = useCallback((e) => {
    const fileName = e.target.files?.[0]?.name || '';
    setQuestData(prev => ({ ...prev, photo: fileName }));
  }, []);

  const handleReflectionChange = useCallback((e) => {
    setQuestData(prev => ({ ...prev, reflection: e.target.value }));
  }, []);

  const closeModal = useCallback(() => {
    setShowQuestModal(false);
    setSelectedSkill(null);
    setQuestData({ photo: '', reflection: '' });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white overflow-hidden">
      {/* Starfield Background */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 100 }, (_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${Math.random() * 3 + 2}s`
            }}
          />
        ))}
      </div>

      {/* Header */}
      <div className="relative z-10 p-6 bg-black/30 backdrop-blur-sm">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              ⭐ Constellation Skill Tree ⭐
            </h1>
            <p className="text-lg text-gray-300 mt-2">พัฒนาตัวเองเป็นฮีโร่ในชีวิตจริง</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-yellow-400">Level {playerData.level}</div>
            <div className="text-lg text-gray-300">{playerData.totalExp} EXP</div>
            <div className="text-sm text-green-400">
              {playerData.completedSkills.length} Skills Completed
            </div>
          </div>
        </div>
      </div>

      {/* Skill Tree */}
      <div className="relative w-full h-screen">
        {Object.entries(constellations).map(([key, constellation]) =>
          renderConstellation(key, constellation)
        )}
      </div>

      {/* Quest Modal */}
      {showQuestModal && selectedSkill && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-xl p-6 max-w-lg w-full border-2 border-purple-500">
            <h2 className="text-2xl font-bold mb-4 text-center">
              🌟 {selectedSkill.name} 🌟
            </h2>
           
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span
                  className="px-3 py-1 rounded-full text-sm font-semibold"
                  style={{ backgroundColor: getDifficultyColor(selectedSkill.difficulty) }}
                >
                  {selectedSkill.difficulty}
                </span>
                <span className="text-yellow-400 font-bold">+{selectedSkill.expReward} EXP</span>
              </div>
             
              <div className="bg-gray-800 p-4 rounded-lg mb-4">
                <h3 className="font-bold mb-2">🎯 ภารกิจ:</h3>
                <p className="text-gray-300">{selectedSkill.quest}</p>
                <p className="text-sm text-gray-400 mt-2">⏱️ ระยะเวลา: {selectedSkill.duration}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  📸 อัพโหลดรูปภาพยืนยัน:
                </label>
                <input
                  type="file"
                  accept="image/*"
                  className="w-full p-2 bg-gray-800 border border-gray-600 rounded"
                  onChange={handleFileChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  ✍️ เขียนความในใจ/ประสบการณ์:
                </label>
                <textarea
                  className="w-full p-3 bg-gray-800 border border-gray-600 rounded h-24 resize-none"
                  placeholder="เล่าประสบการณ์ หรือ สิ่งที่ได้เรียนรู้จากการทำภารกิจนี้..."
                  value={questData.reflection}
                  onChange={handleReflectionChange}
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                className="flex-1 bg-gray-600 hover:bg-gray-700 py-3 rounded-lg font-semibold transition-colors"
                onClick={closeModal}
              >
                ยกเลิก
              </button>
              <button
                className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                  questData.photo && questData.reflection
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                    : 'bg-gray-600 cursor-not-allowed'
                }`}
                onClick={completeQuest}
                disabled={!questData.photo || !questData.reflection}
              >
                ✅ ปลดล็อกทักษะ!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="fixed bottom-4 left-4 bg-black/50 backdrop-blur-sm p-4 rounded-lg">
        <h3 className="font-bold mb-2">ระดับความยาก:</h3>
        <div className="space-y-1 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-green-400" />
            <span>Basic - ง่าย</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-yellow-400" />
            <span>Medium - ปานกลาง</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-red-400" />
            <span>Hard - ยาก</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-purple-400" />
            <span>Hardcore - สุดยอด!</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConstellationSkillTree;