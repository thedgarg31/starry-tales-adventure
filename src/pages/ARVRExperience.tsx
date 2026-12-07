import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Video, Info, XCircle, PlayCircle } from 'lucide-react';

const vrVideos = [
  {
    title: 'AR/VR Experience 1',
    filename: '/vr/3D vr video Kayak Extreme.mp4',
    thumbnail: '/vr/vr-cover-4k-adventure.jpg',
  },
  {
    title: 'AR/VR Experience 2',
    filename: '/vr/Virtual Reality Roller Coaster on the Moon_ 3D Video for VR Box, vr headsets, Samsung Gear VR.mp4',
    thumbnail: '/vr/vr-cover-jurassic-world.jpg',
  },
  {
    title: 'AR/VR Experience 3',
    filename: '/vr/3D Roller Coaster 05 VR Videos 3D SBS [Google Cardboard VR Experience] VR Box Virtual Reality Video.mp4',
    thumbnail: '/vr/vr-cover-mammut.jpg',
  },
  {
    title: 'AR/VR Experience 4',
    filename: '/vr/3D VR VIDEOS 526 4K.mp4',
    thumbnail: '/vr/vr-cover-dinosaurs-360.jpg',
  },
  {
    title: 'AR/VR Experience 5',
    filename: '/vr/Extreme VR Roller Coaster_ Virtual Reality 3D Video for Samsung Gear VR Box.mp4',
    thumbnail: '/vr/vr-cover-spiderman.jpg',
  },
  {
    title: 'AR/VR Experience 6',
    filename: '/vr/3D Roller Coasters S VR Videos 3D SBS [Google Cardboard VR Experience] VR Box Virtual Reality Video.mp4',
    thumbnail: '/vr/vr-cover-zoo.jpg',
  },
];

const instructions = [
  'Make sure you have permission from an adult before using VR.',
  'For the best experience, use a VR headset or Google Cardboard.',
  'Be aware of your surroundings and stay safe!',
  'If you feel dizzy or uncomfortable, stop immediately.',
  'Turn up your sound for immersive audio!',
  'Some videos may take a moment to load.'
];

const ARVRExperience = () => {
  const [showInstructions, setShowInstructions] = useState(true);
  const [playingIndex, setPlayingIndex] = useState<number|null>(null);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 dark:from-gray-900 dark:to-gray-800 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Video className="w-8 h-8 text-purple-500" /> AR/VR Experience
          </h1>
          <Button variant="outline" onClick={() => navigate(-1)}>
            Back
          </Button>
        </div>
        <Dialog open={showInstructions}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-500" /> Welcome to the AR/VR Gallery!
              </DialogTitle>
            </DialogHeader>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-200">
              {instructions.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
            <DialogFooter>
              <Button onClick={() => setShowInstructions(false)}>
                Got it!
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <div className="overflow-x-auto pb-4 mt-8">
          <div className="flex flex-row gap-6 min-w-max">
            {vrVideos.map((video, idx) => (
              <div key={idx} className="min-w-[260px] max-w-xs rounded-xl bg-white dark:bg-gray-900 shadow-lg p-0 flex flex-col h-full">
                <img src={video.thumbnail} alt={video.title} className="w-full h-40 object-cover rounded-t-xl border-b-2 border-purple-200 dark:border-purple-700" />
                <div className="flex flex-col flex-1 justify-between p-4">
                  <div className="font-semibold text-lg mb-2 text-center">{video.title}</div>
                  <div className="flex-1" />
                  <Button onClick={() => setPlayingIndex(idx)} className="w-full flex items-center gap-2 justify-center mt-4">
                    <PlayCircle className="w-5 h-5" /> Play
                  </Button>
                </div>
                {playingIndex === idx && (
                  <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
                    <div className="w-full h-full flex items-center justify-center relative">
                      <button className="absolute top-4 right-4 text-gray-300 hover:text-red-500 z-10" onClick={() => setPlayingIndex(null)}>
                        <XCircle className="w-10 h-10" />
                      </button>
                      <div className="flex flex-col items-center justify-center w-full h-full">
                        <video
                          src={video.filename}
                          className="w-full max-w-3xl h-auto object-contain bg-black rounded-xl shadow-lg"
                          style={{ maxHeight: '80vh' }}
                          controls
                          autoPlay
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ARVRExperience; 