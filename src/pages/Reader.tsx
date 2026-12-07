import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, Play, Pause, Volume2, Star, Eye, EyeOff, Mic, Sparkles } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import MascotOwl from '@/components/MascotOwl';
import VoiceAssistant from '@/components/VoiceAssistant';
import AchievementCelebration from '@/components/AchievementCelebration';

const storyContent: { [key: string]: any } = {
  '1': {
    title: "The Wise Crow and the Pot",
    moral: "Never give up. Use your intelligence to solve problems!",
    pages: [
      {
        text: "Once upon a time, in a hot summer day, a thirsty crow was flying around looking for water. The sun was blazing hot, and the poor crow's throat was very dry.",
        images: [
          "/story-1-page-1.jpg"
        ],
        narration: "Once upon a time, in a hot summer day, a thirsty crow was flying around looking for water."
      },
      {
        text: "Finally, the crow spotted a pot under a tree. He flew down quickly, hoping to find water. But when he looked inside, there was only a little bit of water at the bottom - too low for his beak to reach!",
        images: [
          "/story-1-page-2.jpg"
        ],
        narration: "Finally, the crow spotted a pot under a tree. He flew down quickly, hoping to find water."
      },
      {
        text: "The clever crow didn't give up. He noticed small stones scattered around the pot. 'I have an idea!' he thought. One by one, he picked up stones with his beak and dropped them into the pot.",
        images: [
          "/story-1-page-3.jpg"
        ],
        narration: "The clever crow didn't give up. He noticed small stones scattered around the pot."
      },
      {
        text: "As more stones fell into the pot, the water level began to rise higher and higher. Soon, the water reached the top where the crow could easily drink it. The wise crow had solved his problem with patience and cleverness!",
        images: [
          "/story-1-page-4.jpg"
        ],
        narration: "As more stones fell into the pot, the water level began to rise higher and higher."
      }
    ]
  },
  '2': {
    title: "Birbal's Clever Solution",
    moral: "Wisdom and clever thinking can solve even the trickiest problems.",
    pages: [
      {
        text: "Emperor Akbar had lost his precious ring in the royal garden. He was very upset and called for his wisest advisor, Birbal, to help find it.",
        images: [
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600",
          "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600",
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600"
        ],
        narration: "Emperor Akbar had lost his precious ring in the royal garden."
      },
      {
        text: "Birbal looked around the garden and noticed all the gardeners working. He had a clever idea to find the real thief without accusing anyone directly.",
        images: [
          "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600",
          "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600"
        ],
        narration: "Birbal looked around the garden and noticed all the gardeners working."
      },
      {
        text: "Birbal gathered all the gardeners and gave each one a stick of the same length. 'The thief's stick will grow by two inches overnight,' he announced. 'Bring them back tomorrow morning.'",
        images: [
          "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600",
          "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600",
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600"
        ],
        narration: "Birbal gathered all the gardeners and gave each one a stick of the same length."
      },
      {
        text: "The next morning, one gardener came with a stick that was two inches shorter! He had cut it thinking it would grow. Birbal smiled - he had found the thief through his cleverness, and the ring was recovered.",
        images: [
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
          "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600",
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600"
        ],
        narration: "The next morning, one gardener came with a stick that was two inches shorter!"
      }
    ]
  },
  '3': {
    title: "The Golden Fish",
    moral: "Kindness and generosity bring happiness to everyone.",
    pages: [
      {
        text: "A poor fisherman went to the river every day to catch fish for his family. One day, his net felt unusually heavy. When he pulled it up, he found a beautiful golden fish!",
        images: [
          "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600",
          "https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?w=600"
        ],
        narration: "A poor fisherman went to the river every day to catch fish for his family."
      },
      {
        text: "The golden fish spoke in a magical voice: 'Please let me go, kind fisherman. In return, I will grant you three wishes!' The fisherman was amazed but agreed to set the fish free.",
        images: [
          "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600",
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600"
        ],
        narration: "The golden fish spoke in a magical voice: Please let me go, kind fisherman."
      },
      {
        text: "For his first wish, the fisherman asked for food for his hungry family. Instantly, his small hut was filled with delicious meals. His family was overjoyed!",
        images: [
          "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=600",
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600",
          "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600"
        ],
        narration: "For his first wish, the fisherman asked for food for his hungry family."
      },
      {
        text: "The wise fisherman used his remaining wishes to help others in his village. He wished for a well of fresh water and a school for children. The golden fish granted all wishes, and the village prospered forever.",
        images: [
          "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600",
          "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=600",
          "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600"
        ],
        narration: "The wise fisherman used his remaining wishes to help others in his village."
      }
    ]
  },
  '4': {
    title: "The Magical Banyan Tree",
    moral: "Magic is everywhere if you believe and look for it!",
    pages: [
      {
        text: "In a small village, there stood an ancient banyan tree that was said to be magical. Children often played under its shade, but they never knew its secret power.",
        images: [
          "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
        ],
        narration: "In a small village, there stood an ancient banyan tree that was said to be magical."
      },
      {
        text: "One day, Maya and Arjun discovered a glowing door in the tree trunk. When they touched it, the door opened to reveal a swirling portal of colors!",
        images: [
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600"
        ],
        narration: "One day, Maya and Arjun discovered a glowing door in the tree trunk."
      },
      {
        text: "They stepped through the portal and found themselves in a land of floating islands and rainbow bridges. Friendly cloud creatures welcomed them to this magical realm.",
        images: [
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600"
        ],
        narration: "They stepped through the portal and found themselves in a land of floating islands."
      },
      {
        text: "After amazing adventures, the children returned home with hearts full of wonder. They learned that magic exists everywhere - you just need to believe and look for it!",
        images: [
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
        ],
        narration: "After amazing adventures, the children returned home with hearts full of wonder."
      }
    ]
  },
  '5': {
    title: "The Brave Little Sparrow",
    moral: "Bravery means helping others, even when you're scared.",
    pages: [
      {
        text: "In a bustling city, a little sparrow named Cheeku lived on a tall building. Unlike other sparrows, Cheeku was afraid of flying high and always stayed close to the ground.",
        images: [
          "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600"
        ],
        narration: "In a bustling city, a little sparrow named Cheeku lived on a tall building."
      },
      {
        text: "One day, Cheeku saw a kitten stuck on a tree branch, crying for help. All the other animals were too big or too small to help, but Cheeku realized he might be just the right size.",
        images: [
          "https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600"
        ],
        narration: "One day, Cheeku saw a kitten stuck on a tree branch, crying for help."
      },
      {
        text: "Despite his fear, Cheeku took a deep breath and flew higher than he ever had before. He reached the frightened kitten and guided her safely down to the ground.",
        images: [
          "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600",
          "https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600"
        ],
        narration: "Despite his fear, Cheeku took a deep breath and flew higher than he ever had before."
      },
      {
        text: "From that day on, Cheeku was no longer afraid of heights. He learned that being brave doesn't mean you're not scared - it means you do the right thing even when you are scared.",
        images: [
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600",
          "https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?w=600"
        ],
        narration: "From that day on, Cheeku was no longer afraid of heights."
      }
    ]
  },
  '6': {
    title: "The Monkey and the Crocodile",
    pages: [
      {
        text: "On a riverbank lived a clever monkey who loved eating sweet mangoes. Every day, he would swing from branch to branch, enjoying the juicy fruits high up in the trees.",
        images: [
          "https://images.unsplash.com/photo-1501286353178-1ec881214838?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=600"
        ],
        narration: "On a riverbank lived a clever monkey who loved eating sweet mangoes."
      },
      {
        text: "One day, a crocodile swam near the bank and struck up a friendship with the monkey. The kind monkey would drop mangoes into the water for his new friend to enjoy.",
        images: [
          "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=600",
          "https://images.unsplash.com/photo-1501286353178-1ec881214838?w=600",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600"
        ],
        narration: "One day, a crocodile swam near the bank and struck up a friendship with the monkey."
      },
      {
        text: "The crocodile's wife became jealous and demanded that her husband bring the monkey's heart for dinner. Reluctantly, the crocodile invited the monkey for a ride across the river.",
        images: [
          "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=600",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600",
          "https://images.unsplash.com/photo-1501286353178-1ec881214838?w=600"
        ],
        narration: "The crocodile's wife became jealous and demanded that her husband bring the monkey's heart."
      },
      {
        text: "Midway across the river, the crocodile revealed his true intention. The clever monkey quickly said, 'Oh! I left my heart back in the mango tree. Let's go back and get it!' The foolish crocodile turned around, and the monkey escaped safely.",
        images: [
          "https://images.unsplash.com/photo-1501286353178-1ec881214838?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=600"
        ],
        narration: "The clever monkey quickly said, Oh! I left my heart back in the mango tree."
      }
    ]
  },
  '7': {
    title: "The Dancing Peacock",
    pages: [
      {
        text: "In a beautiful forest lived a proud peacock named Raja who thought he was the most beautiful bird in the world. He would spend hours admiring his colorful feathers in the pond.",
        images: [
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600"
        ],
        narration: "In a beautiful forest lived a proud peacock named Raja who thought he was the most beautiful bird."
      },
      {
        text: "One rainy day, Raja saw a little sparrow helping other birds find shelter. While Raja worried about his feathers getting wet, the sparrow worked tirelessly to help everyone.",
        images: [
          "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600"
        ],
        narration: "One rainy day, Raja saw a little sparrow helping other birds find shelter."
      },
      {
        text: "When the rain stopped, all the forest animals gathered around the little sparrow to thank her. Raja realized that true beauty comes from kindness and helping others, not just colorful feathers.",
        images: [
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600"
        ],
        narration: "Raja realized that true beauty comes from kindness and helping others."
      },
      {
        text: "From that day forward, Raja used his beautiful dance not just to show off, but to entertain and bring joy to all the forest creatures. He became the most beloved bird in the forest.",
        images: [
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600"
        ],
        narration: "From that day forward, Raja used his beautiful dance to bring joy to all the forest creatures."
      }
    ]
  },
  '8': {
    title: "The Generous Elephant",
    pages: [
      {
        text: "In the heart of Africa lived Gaju, a kind elephant who was loved by all the animals in the savanna. He was always ready to help anyone in need with his great strength.",
        images: [
          "https://images.unsplash.com/photo-1439886183900-e79ec0057170?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
        ],
        narration: "In the heart of Africa lived Gaju, a kind elephant who was loved by all the animals."
      },
      {
        text: "One year, a terrible drought came to the savanna. All the rivers dried up and the animals couldn't find water anywhere. They were all very thirsty and worried.",
        images: [
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600"
        ],
        narration: "One year, a terrible drought came to the savanna and all the rivers dried up."
      },
      {
        text: "Gaju remembered a secret underground spring his grandmother had shown him years ago. He used his strong trunk and tusks to dig deep into the ground until fresh water bubbled up.",
        images: [
          "https://images.unsplash.com/photo-1439886183900-e79ec0057170?w=600",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600",
          "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600"
        ],
        narration: "Gaju used his strong trunk and tusks to dig deep until fresh water bubbled up."
      },
      {
        text: "All the animals came to drink from Gaju's well. He made sure everyone got their share of water, even the tiniest insects. His generous heart had saved the entire savanna!",
        images: [
          "https://images.unsplash.com/photo-1439886183900-e79ec0057170?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
        ],
        narration: "All the animals came to drink and Gaju made sure everyone got their share of water."
      }
    ]
  },
  '9': {
    title: "The Mystery of the Talking Parrot",
    pages: [
      {
        text: "In a small town lived siblings Priya and Rahul who loved solving puzzles. One day, they found a colorful parrot in their garden that could speak in riddles and rhymes.",
        images: [
          "https://images.unsplash.com/photo-1615835974426-2c0da2bf9afe?w=600",
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600",
          "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600"
        ],
        narration: "Priya and Rahul found a colorful parrot that could speak in riddles and rhymes."
      },
      {
        text: "The parrot told them: 'Where books sleep and knowledge keeps, under the oldest tree that weeps, you'll find what the old man seeks.' The children were puzzled by this mysterious message.",
        images: [
          "https://images.unsplash.com/photo-1615835974426-2c0da2bf9afe?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600"
        ],
        narration: "The parrot gave them a mysterious riddle about books and an old tree."
      },
      {
        text: "They realized the riddle was about the town library, which was built under a giant weeping willow tree. They found Mr. Kumar, the librarian, searching desperately for something.",
        images: [
          "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600",
          "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600",
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600"
        ],
        narration: "They realized the riddle was about the town library under the weeping willow tree."
      },
      {
        text: "Following the parrot's clues, they found Mr. Kumar's lost reading glasses hidden among the roots of the old tree. The grateful librarian revealed that the parrot belonged to his grandfather, a famous detective!",
        images: [
          "https://images.unsplash.com/photo-1615835974426-2c0da2bf9afe?w=600",
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
          "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600"
        ],
        narration: "They found the lost glasses and learned the parrot belonged to a famous detective!"
      }
    ]
  },
  '10': {
    title: "The Little Train That Could",
    pages: [
      {
        text: "In a busy railway yard lived Chotu, a small blue train who dreamed of carrying passengers across the mountains. But everyone said he was too little for such a big job.",
        images: [
          "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600",
          "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
        ],
        narration: "In a railway yard lived Chotu, a small blue train who dreamed of carrying passengers."
      },
      {
        text: "One stormy night, the big express train broke down on the mountain track. Hundreds of passengers were stranded, including families with young children who needed to get home.",
        images: [
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600",
          "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600"
        ],
        narration: "One stormy night, the big express train broke down with passengers stranded."
      },
      {
        text: "Chotu volunteered to help, even though the mountain track was steep and dangerous. 'I think I can, I think I can,' he puffed as he slowly climbed the mountain, carrying the grateful passengers.",
        images: [
          "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600"
        ],
        narration: "Chotu volunteered to help, saying 'I think I can, I think I can' as he climbed."
      },
      {
        text: "Against all odds, brave little Chotu successfully brought everyone safely home. From that day forward, he became the most trusted train on the mountain route, proving that size doesn't matter when you have courage!",
        images: [
          "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600",
          "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
        ],
        narration: "Chotu successfully brought everyone home and became the most trusted mountain train."
      }
    ]
  },
  '11': {
    title: "The Lion and the Mouse",
    pages: [
      {
        text: "In the heart of a vast jungle, a mighty lion was sleeping peacefully under the shade of a large tree. The king of the jungle was having pleasant dreams.",
        images: [
          "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
        ],
        narration: "In the heart of a vast jungle, a mighty lion was sleeping peacefully under the shade of a large tree."
      },
      {
        text: "A tiny mouse was playing nearby and accidentally ran across the lion's nose. The lion woke up with a roar and caught the little mouse in his powerful paw.",
        images: [
          "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=600",
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
        ],
        narration: "A tiny mouse was playing nearby and accidentally ran across the lion's nose."
      },
      {
        text: "'Please don't eat me!' squeaked the frightened mouse. 'I'm too small to be your meal, but if you let me go, I promise to help you someday.' The lion laughed but decided to let the mouse go.",
        images: [
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600",
          "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
        ],
        narration: "Please don't eat me! squeaked the frightened mouse."
      },
      {
        text: "Days later, the lion was caught in a hunter's net. He roared and struggled but couldn't break free. The little mouse heard his cries and quickly gnawed through the ropes with his sharp teeth, setting the lion free.",
        images: [
          "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=600",
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600"
        ],
        narration: "The little mouse heard his cries and quickly gnawed through the ropes with his sharp teeth."
      }
    ]
  },
  '12': {
    title: "The Magic Carpet Adventure",
    pages: [
      {
        text: "Aisha and Omar were exploring their grandmother's dusty attic when they found an old, beautiful carpet rolled up in the corner. Its patterns seemed to shimmer in the dim light.",
        images: [
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600",
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600"
        ],
        narration: "Aisha and Omar were exploring their grandmother's dusty attic when they found an old, beautiful carpet."
      },
      {
        text: "As soon as they unrolled the carpet and sat on it, it began to glow and slowly rose into the air! 'Hold on tight!' shouted Aisha as they soared out of the attic window.",
        images: [
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600",
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600"
        ],
        narration: "As soon as they sat on it, the carpet began to glow and slowly rose into the air!"
      },
      {
        text: "They flew over mountains capped with snow, across vast deserts with golden sand dunes, and above green forests filled with singing birds. The world looked magical from up high.",
        images: [
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600"
        ],
        narration: "They flew over mountains, across deserts, and above green forests filled with singing birds."
      },
      {
        text: "As the sun began to set, the magic carpet gently carried them back home. They carefully rolled it up, knowing they would return for more adventures tomorrow.",
        images: [
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600"
        ],
        narration: "As the sun began to set, the magic carpet gently carried them back home."
      }
    ]
  },
  '13': {
    title: "The Helpful Ant Colony",
    pages: [
      {
        text: "In a peaceful meadow lived a colony of hardworking ants. They had built their home near a stream and worked together every day to gather food and take care of their community.",
        images: [
          "https://images.unsplash.com/photo-1542736036-cdf4f0cbb2dd?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600"
        ],
        narration: "In a peaceful meadow lived a colony of hardworking ants near a stream."
      },
      {
        text: "One day, heavy rains caused the stream to overflow, threatening to flood their underground home. The water was rising quickly and all their food stores were in danger.",
        images: [
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1542736036-cdf4f0cbb2dd?w=600"
        ],
        narration: "Heavy rains caused the stream to overflow, threatening their underground home."
      },
      {
        text: "The queen ant called for all ants to work together. Some ants formed chains to pass food to safety, others built tiny dams with leaves and mud, while some carried the baby ants to higher ground.",
        images: [
          "https://images.unsplash.com/photo-1542736036-cdf4f0cbb2dd?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600"
        ],
        narration: "The queen ant called for teamwork to save food and build dams with leaves and mud."
      },
      {
        text: "Through their amazing teamwork and cooperation, the ant colony successfully saved their home and all their winter food. They learned that when everyone works together, no challenge is too big to overcome.",
        images: [
          "https://images.unsplash.com/photo-1542736036-cdf4f0cbb2dd?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600"
        ],
        narration: "Through teamwork, the ant colony saved their home and learned that cooperation overcomes challenges."
      }
    ]
  },
  '14': {
    title: "The Rainbow Bridge",
    pages: [
      {
        text: "In a valley between two mountains, people could only cross from one side to the other by taking a long, dangerous path through the forest. Many wished for an easier way to visit their friends and family.",
        images: [
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600"
        ],
        narration: "In a valley between mountains, people took a dangerous path to cross to the other side."
      },
      {
        text: "One day, after a terrible storm, something magical happened. A beautiful rainbow appeared, but this rainbow was different - it was solid and glowed with a soft, warm light.",
        images: [
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600"
        ],
        narration: "After a storm, a magical rainbow appeared that was solid and glowed with warm light."
      },
      {
        text: "A brave little girl named Meera was the first to step onto the rainbow bridge. To everyone's amazement, it held her weight perfectly! Soon, people from both sides were crossing safely.",
        images: [
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600",
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
        ],
        narration: "A brave girl named Meera was first to step on the rainbow bridge, and it held perfectly!"
      },
      {
        text: "The rainbow bridge appeared after every storm, bringing communities together. The people learned that even after the darkest storms, something beautiful and hopeful can emerge to connect hearts.",
        images: [
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
        ],
        narration: "The rainbow bridge appeared after storms, teaching that beauty emerges after darkness."
      }
    ]
  },
  '15': {
    title: "The Singing Nightingale",
    pages: [
      {
        text: "In a kingdom where people had forgotten how to smile, lived a small nightingale with the most beautiful voice. The king was sad and had banned all music and laughter from his land.",
        images: [
          "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600",
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600",
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600"
        ],
        narration: "In a kingdom where people forgot to smile, lived a nightingale with a beautiful voice."
      },
      {
        text: "Every night, the little nightingale would sing secret lullabies from her tree outside the palace walls. Her melodies were so sweet that they could heal broken hearts and bring peace to troubled minds.",
        images: [
          "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600"
        ],
        narration: "Every night, the nightingale sang secret lullabies that could heal hearts and bring peace."
      },
      {
        text: "One sleepless night, the sad king heard the nightingale's song drifting through his window. For the first time in years, tears of joy rolled down his cheeks and he remembered what happiness felt like.",
        images: [
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600",
          "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600",
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600"
        ],
        narration: "The sad king heard the song and for the first time in years, felt happiness."
      },
      {
        text: "The next morning, the king lifted the ban on music and invited the nightingale to live in the royal garden. Her songs brought joy back to the entire kingdom, and people remembered how to laugh and sing again.",
        images: [
          "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600"
        ],
        narration: "The king lifted the ban on music and the nightingale's songs brought joy to the kingdom."
      }
    ]
  },
  '16': {
    title: "The Secret Garden",
    pages: [
      {
        text: "Behind the old school building, hidden by tall walls and thick vines, lay a forgotten garden that had been locked away for many years. No one remembered what treasures it might hold.",
        images: [
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
        ],
        narration: "Behind the old school lay a forgotten garden locked away for many years."
      },
      {
        text: "Three curious students - Rohan, Kavya, and Arpit - discovered a rusty key while cleaning the school basement. They wondered what door it might open and decided to explore.",
        images: [
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600"
        ],
        narration: "Three students found a rusty key and decided to explore what it might open."
      },
      {
        text: "The key opened the garden gate, revealing a magical place where flowers sang soft melodies, trees bore fruits of different seasons, and butterflies painted colorful patterns in the air.",
        images: [
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
        ],
        narration: "The key opened a magical garden where flowers sang and trees bore fruits of all seasons."
      },
      {
        text: "The children learned that the garden thrived on care and kindness. They tended to it every day, and soon their school became known for having the most beautiful and magical garden in the world.",
        images: [
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600",
          "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600"
        ],
        narration: "The children tended the garden with care, making their school famous for its magical beauty."
      }
    ]
  },
  '17': {
    title: "The Wise Old Turtle",
    pages: [
      {
        text: "In a crystal-clear pond lived Dadaji, an ancient turtle who was 200 years old. All the young animals in the forest came to him for advice because he had seen and learned so much in his long life.",
        images: [
          "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=600",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600"
        ],
        narration: "In a crystal pond lived Dadaji, a 200-year-old turtle who gave advice to young animals."
      },
      {
        text: "One day, a young rabbit came crying to Dadaji. 'I lost the race again! I'm not fast enough, not smart enough, not good enough at anything!' she sobbed.",
        images: [
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600",
          "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600"
        ],
        narration: "A young rabbit came crying that she wasn't fast or smart or good enough at anything."
      },
      {
        text: "Dadaji smiled gently and said, 'My dear, I am the slowest animal in this forest, yet everyone comes to me for wisdom. Speed isn't everything. Your kind heart and gentle nature are your greatest strengths.'",
        images: [
          "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=600",
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600"
        ],
        narration: "Dadaji said that being slow didn't matter, and her kind heart was her greatest strength."
      },
      {
        text: "The rabbit learned that everyone has unique gifts and that comparison steals joy. From that day, she helped other animals discover their own special talents, becoming the forest's beloved encourager.",
        images: [
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600",
          "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600"
        ],
        narration: "The rabbit learned everyone has unique gifts and became the forest's beloved encourager."
      }
    ]
  },
  '18': {
    title: "The Flying Horse",
    pages: [
      {
        text: "High in the mountains lived Tara, a lonely girl whose only friend was her imagination. She dreamed of adventures and magical creatures, but her remote village had no other children to play with.",
        images: [
          "https://images.unsplash.com/photo-1452378174528-3090a4bba7b2?w=600",
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
        ],
        narration: "High in the mountains lived Tara, a lonely girl who dreamed of magical adventures."
      },
      {
        text: "One misty morning, Tara discovered a beautiful white horse with enormous feathered wings trapped in a thorny bush. The magnificent creature looked at her with kind, intelligent eyes.",
        images: [
          "https://images.unsplash.com/photo-1452378174528-3090a4bba7b2?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600"
        ],
        narration: "Tara found a white horse with feathered wings trapped in thorny bushes."
      },
      {
        text: "Carefully, Tara freed the winged horse from the thorns and bandaged his injured wing with strips from her scarf. The grateful horse, whose name was Vayu, offered to take her on a flying adventure.",
        images: [
          "https://images.unsplash.com/photo-1452378174528-3090a4bba7b2?w=600",
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
        ],
        narration: "Tara freed and healed Vayu the winged horse, who offered her a flying adventure."
      },
      {
        text: "Together, Tara and Vayu soared through clouds and visited faraway lands, making friends with children from different cultures. Tara learned that kindness creates the most magical friendships of all.",
        images: [
          "https://images.unsplash.com/photo-1452378174528-3090a4bba7b2?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600"
        ],
        narration: "Tara and Vayu visited faraway lands and learned that kindness creates magical friendships."
      }
    ]
  },
  '19': {
    title: "The Lighthouse Keeper's Tale",
    pages: [
      {
        text: "On a rocky island stood a tall lighthouse, where old Captain Ravi kept the light burning to guide ships safely to shore. He had been the lighthouse keeper for forty years, through calm seas and terrible storms.",
        images: [
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600"
        ],
        narration: "On a rocky island, Captain Ravi kept the lighthouse burning for forty years."
      },
      {
        text: "One night, the worst storm in decades struck the coast. Giant waves crashed against the lighthouse and strong winds howled like wild beasts, threatening to extinguish the vital light.",
        images: [
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600",
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600"
        ],
        narration: "The worst storm in decades struck with giant waves and howling winds."
      },
      {
        text: "Despite the danger, Captain Ravi climbed the lighthouse steps again and again to keep the beacon shining. He could see a passenger ship struggling against the waves, desperately needing guidance to safety.",
        images: [
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600"
        ],
        narration: "Captain Ravi climbed the lighthouse steps to keep the beacon shining for a struggling ship."
      },
      {
        text: "Thanks to Captain Ravi's dedication, the ship with 200 passengers reached the harbor safely. The grateful captain visited the lighthouse to thank the hero who had risked everything to save them all.",
        images: [
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
        ],
        narration: "Thanks to Captain Ravi's dedication, 200 passengers reached harbor safely."
      }
    ]
  },
  '20': {
    title: "The Magic Paintbrush",
    pages: [
      {
        text: "Young Priya loved to paint but her family was too poor to buy proper art supplies. She painted with mud and water on rocks, dreaming of having real paints and brushes.",
        images: [
          "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600",
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600"
        ],
        narration: "Young Priya loved to paint but her family was too poor to buy proper art supplies."
      },
      {
        text: "One day, an old artist saw Priya's talent and gave her a special paintbrush. 'This is magical,' he said with a wink. 'Paint with your heart, and amazing things will happen.'",
        images: [
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
          "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600",
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600"
        ],
        narration: "One day, an old artist saw Priya's talent and gave her a special paintbrush."
      },
      {
        text: "When Priya painted a bird, it fluttered off the canvas and began to sing! When she painted flowers, their sweet fragrance filled the air. Everything she painted came to life!",
        images: [
          "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600"
        ],
        narration: "When Priya painted a bird, it fluttered off the canvas and began to sing!"
      },
      {
        text: "Priya used her magic paintbrush to help her village. She painted wells for fresh water, fruit trees for food, and beautiful gardens for everyone to enjoy. Her kind heart made the magic even stronger.",
        images: [
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
          "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600",
          "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600"
        ],
        narration: "Priya used her magic paintbrush to help her village with wells, fruit trees, and beautiful gardens."
      }
    ]
  }
};

const difficultWords: { [key: string]: any } = {
  'blazing': {
    meaning: 'Very hot and bright',
    pronunciation: 'BLAY-zing',
    usage: 'The blazing sun made everyone feel very hot.'
  },
  'scattered': {
    meaning: 'Spread out in different places',
    pronunciation: 'SKAT-erd',
    usage: 'The toys were scattered all over the room.'
  },
  'patience': {
    meaning: 'Being calm and waiting without getting upset',
    pronunciation: 'PAY-shence',
    usage: 'She showed patience while waiting for her turn.'
  },
  'precious': {
    meaning: 'Very valuable and important',
    pronunciation: 'PRESH-us',
    usage: 'The precious ring belonged to the queen.'
  },
  'cleverness': {
    meaning: 'Being smart and quick to understand',
    pronunciation: 'KLEV-er-ness',
    usage: 'His cleverness helped him solve the puzzle.'
  },
  'magical': {
    meaning: 'Having special powers like magic',
    pronunciation: 'MAJ-i-kal',
    usage: 'The magical wand could make things disappear.'
  },
  'ancient': {
    meaning: 'Very old, from long ago',
    pronunciation: 'AYN-shent',
    usage: 'The ancient tree was hundreds of years old.'
  },
  'bustling': {
    meaning: 'Very busy with lots of activity',
    pronunciation: 'BUS-ling',
    usage: 'The bustling market was full of people shopping.'
  }
};

// For all stories, update each page's images array to:
// images: [`/story-{storyId}-page-{pageIndex+1}.jpg`]
Object.keys(storyContent).forEach(storyId => {
  storyContent[storyId].pages.forEach((page, idx) => {
    page.images = [`/story-${storyId}-page-${idx + 1}.jpg`];
  });
});

const Reader = () => {
  const { storyId } = useParams();
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [isARVRMode, setIsARVRMode] = useState(false);
  const [showVoiceAssistant, setShowVoiceAssistant] = useState(false);
  const [showAchievement, setShowAchievement] = useState(false);
  const [userProgress, setUserProgress] = useState<any>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const speechSynthesis = window.speechSynthesis;
  const [showARVRVideo, setShowARVRVideo] = useState(false);

  const story = storyContent[storyId as string];
  const arvrVideoPath = `/story-${storyId}-360.mp4`;

  useEffect(() => {
    if (!story) {
      navigate('/library');
    }
    
    // Load user progress
    const stats = JSON.parse(localStorage.getItem('storyscape_stats') || '{}');
    setUserProgress(stats);
  }, [story, navigate]);

  useEffect(() => {
    setCurrentImageIndex(0);
  }, [currentPage]);

  if (!story) return null;

  const currentPageData = story.pages[currentPage];
  const isLastPage = currentPage === story.pages.length - 1;

  const handleWordClick = (word: string) => {
    const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
    if (difficultWords[cleanWord]) {
      setSelectedWord(cleanWord);
    }
  };

  const handleNextPage = () => {
    if (isLastPage) {
      setShowAchievement(true);
      const stats = JSON.parse(localStorage.getItem('storyscape_stats') || '{}');
      stats.stars = (stats.stars || 0) + 5;
      stats.completedStories = stats.completedStories || [];
      if (!stats.completedStories.includes(storyId)) {
        stats.completedStories.push(storyId);
      }
      localStorage.setItem('storyscape_stats', JSON.stringify(stats));
      setUserProgress(stats);
      toast({
        title: "Story Complete! 🎉",
        description: "You earned 5 stars! Well done, young reader!"
      });
    } else {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const toggleAudio = () => {
    if (isPlaying) {
      speechSynthesis.cancel();
      setIsPlaying(false);
      toast({
        title: "Audio Paused",
        description: "Story narration has been paused"
      });
    } else {
      const utterance = new SpeechSynthesisUtterance(currentPageData.narration);
      utterance.rate = 0.8;
      utterance.pitch = 1.1;
      utterance.voice = speechSynthesis.getVoices().find(voice => voice.name.includes('Google') || voice.name.includes('Microsoft')) || speechSynthesis.getVoices()[0];
      
      utterance.onend = () => {
        setIsPlaying(false);
      };

      speechSynthesis.speak(utterance);
      setIsPlaying(true);
      
      toast({
        title: "Playing Audio",
        description: "Listen to the story narration"
      });
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % currentPageData.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => prev === 0 ? currentPageData.images.length - 1 : prev - 1);
  };

  const renderTextWithClickableWords = (text: string) => {
    return text.split(' ').map((word, index) => {
      const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
      const isDifficult = difficultWords[cleanWord];
      
      return (
        <span
          key={index}
          className={`${isDifficult ? 'text-purple-600 dark:text-purple-400 cursor-pointer hover:bg-purple-100 dark:hover:bg-purple-900/30 px-1 py-0.5 rounded transition-colors duration-200 font-medium' : ''}`}
          onClick={() => isDifficult && handleWordClick(cleanWord)}
        >
          {word}{' '}
        </span>
      );
    });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col relative overflow-hidden">
      {/* Sticky Mobile Header with Back Arrow */}
      <div className="sticky top-0 left-0 right-0 z-30 bg-white/90 dark:bg-gray-900/90 backdrop-blur flex items-center px-2 py-2 border-b border-purple-100 dark:border-gray-800 md:hidden">
        <Button
          onClick={() => navigate(-1)}
          variant="ghost"
          size="sm"
          className="rounded-full p-2 hover:bg-white/20"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <span className="ml-2 text-lg font-bold text-gray-800 dark:text-gray-200 truncate">
          {story?.title}
        </span>
      </div>
      {/* Background decorative elements */}
      <div className="absolute inset-0 bedtime-gradient-soft opacity-30 pointer-events-none"></div>
      <div className="absolute top-20 left-10 w-20 h-20 bg-purple-300/20 rounded-full blur-xl pointer-events-none"></div>
      <div className="absolute top-40 right-20 w-32 h-32 bg-pink-300/20 rounded-full blur-xl pointer-events-none"></div>
      <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-blue-300/20 rounded-full blur-xl pointer-events-none"></div>
      <div className="w-full max-w-4xl mx-auto relative z-10 flex-1 flex flex-col overflow-y-auto px-0 md:px-4">
        {/* Header (hidden on mobile, visible on md+) */}
        <div className="hidden md:flex items-center justify-between mb-8 mt-6">
          <div className="flex items-center gap-4">
            <Button
              onClick={() => navigate('/library')}
              variant="ghost"
              size="sm"
              className="rounded-full p-2 hover:bg-white/20 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
                {story.title}
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                Page {currentPage + 1} of {story.pages.length}
              </p>
            </div>
          </div>
          <div className="relative">
            <MascotOwl size={40} animate={showCelebration} className="animate-float-gentle" />
            {showCelebration && (
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center animate-twinkle">
                <Star className="w-3 h-3 text-white" />
              </div>
            )}
          </div>
        </div>
        {/* Story Content */}
        <Card className="story-card mb-8 w-full max-w-full md:max-w-4xl mx-auto">
          <CardContent className="p-4 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {/* Story Images */}
              <div className="order-2 md:order-1 flex flex-col items-center">
                <div className="relative w-full max-w-xs md:max-w-full mx-auto">
                  <img
                    src={currentPageData.images[currentImageIndex]}
                    alt={`Page ${currentPage + 1} - Image ${currentImageIndex + 1}`}
                    className="w-full h-56 md:h-80 object-cover rounded-3xl shadow-lg"
                    style={{ objectPosition: 'center' }}
                  />
                  {currentPageData.images.length > 1 && (
                    <>
                      <Button
                        onClick={prevImage}
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 backdrop-blur-sm"
                        size="sm"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={nextImage}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 backdrop-blur-sm"
                        size="sm"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                      <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-2">
                        {currentPageData.images.map((_: any, index: number) => (
                          <div
                            key={index}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${
                              index === currentImageIndex ? 'bg-white shadow-lg' : 'bg-white/50'
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
              {/* Story Text */}
              <div className="order-1 md:order-2 flex flex-col justify-center">
                <div className="text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300 mb-6 story-text break-words">
                  {renderTextWithClickableWords(currentPageData.text)}
                </div>
                {/* Audio Controls */}
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <Button
                    onClick={toggleAudio}
                    className="btn-bedtime bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-2xl px-6"
                  >
                    {isPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                    {isPlaying ? 'Pause' : 'Play'} Audio
                  </Button>
                  <Volume2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </div>
                {/* AR/VR Mode Toggle */}
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <Button
                    onClick={() => setIsARVRMode(!isARVRMode)}
                    className={`btn-bedtime rounded-2xl px-6 ${
                      isARVRMode 
                        ? 'bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white' 
                        : 'bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border-purple-200 dark:border-purple-700'
                    }`}
                  >
                    {isARVRMode ? <Eye className="w-4 h-4 mr-2" /> : <EyeOff className="w-4 h-4 mr-2" />}
                    {isARVRMode ? 'AR/VR Mode ON' : 'AR/VR Mode'}
                  </Button>
                  {/* AR/VR Video Button */}
                  <Button
                    onClick={() => setShowARVRVideo(true)}
                    className="btn-bedtime bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-2xl px-6"
                  >
                    <span role="img" aria-label="360">🌀</span> 360° Video
                  </Button>
                  <Button
                    onClick={() => setShowVoiceAssistant(!showVoiceAssistant)}
                    className="btn-bedtime bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-2xl px-6"
                  >
                    <Mic className="w-4 h-4 mr-2" />
                    Reading Buddy
                  </Button>
                </div>
                {/* AR/VR Mode Info */}
                {isARVRMode && (
                  <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-5 h-5 text-green-600" />
                      <h4 className="font-semibold text-green-800">AR/VR Mode Active</h4>
                    </div>
                    <p className="text-sm text-green-700">
                      Immerse yourself in the story! Point your device at different surfaces to see the story come to life in augmented reality.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
        {/* Navigation */}
        <div className="flex justify-between items-center px-2 md:px-0 mb-8 w-full">
          <Button
            onClick={handlePrevPage}
            disabled={currentPage === 0}
            variant="outline"
            className="btn-bedtime rounded-2xl px-6 py-3 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm disabled:opacity-50 border-purple-200 dark:border-purple-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          <div className="flex gap-2">
            {story.pages.map((_: any, index: number) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentPage
                    ? 'bg-purple-500 scale-125 shadow-lg'
                    : index < currentPage
                    ? 'bg-green-400'
                    : 'bg-gray-300 dark:bg-gray-600'
                }`}
              />
            ))}
          </div>
          <Button
            onClick={handleNextPage}
            className="btn-bedtime rounded-2xl px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
          >
            {isLastPage ? (
              <>
                Complete <Star className="w-4 h-4 ml-2" />
              </>
            ) : (
              <>
                Next <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </div>
        {/* Word Definition Popup */}
        {selectedWord && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="max-w-md story-card">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2 text-purple-600 dark:text-purple-400">
                  {selectedWord}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  <strong>Pronunciation:</strong> {difficultWords[selectedWord].pronunciation}
                </p>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  <strong>Meaning:</strong> {difficultWords[selectedWord].meaning}
                </p>
                <p className="text-gray-600 dark:text-gray-400 italic mb-4">
                  <strong>Example:</strong> {difficultWords[selectedWord].usage}
                </p>
                <Button
                  onClick={() => setSelectedWord(null)}
                  className="w-full btn-bedtime bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-2xl"
                >
                  Got it!
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
        {/* Celebration Overlay */}
        {showCelebration && (
          <div className="fixed inset-0 bg-gradient-to-br from-purple-500/90 to-pink-500/90 flex items-center justify-center z-50">
            <div className="text-center text-white">
              <div className="relative inline-block mb-6">
                <MascotOwl size={120} className="animate-float-gentle" />
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center animate-twinkle">
                  <Star className="w-4 h-4 text-white" />
                </div>
              </div>
              <h2 className="text-4xl font-bold mb-4">🎉 Amazing Work! 🎉</h2>
              <p className="text-xl mb-2">You completed the bedtime story!</p>
              <p className="text-lg">You earned 5 stars! ⭐⭐⭐⭐⭐</p>
              {story.moral && (
                <div className="mt-6 p-4 bg-white/80 dark:bg-gray-800/80 rounded-2xl shadow-lg text-purple-700 dark:text-purple-300 max-w-lg mx-auto">
                  <h3 className="text-xl font-bold mb-2 text-gradient">Moral of the Story</h3>
                  <p className="text-lg italic">"{story.moral}"</p>
                </div>
              )}
              <Button
                onClick={() => navigate('/library')}
                className="mt-8 btn-bedtime bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-2xl px-8 py-3 text-lg font-semibold"
              >
                Back to Library
              </Button>
            </div>
          </div>
        )}
        {/* Voice Assistant */}
        <VoiceAssistant
          isActive={showVoiceAssistant}
          onToggle={() => setShowVoiceAssistant(!showVoiceAssistant)}
          currentPage={`${currentPage + 1}`}
          currentStory={story.title}
          userProgress={userProgress}
          onNavigate={navigate}
        />
        {/* Achievement Celebration */}
        <AchievementCelebration
          isVisible={showAchievement}
          onClose={() => setShowAchievement(false)}
          achievement={{
            title: "Story Completed!",
            description: `Congratulations! You've finished "${story.title}" and learned a valuable lesson.`,
            type: "story_complete",
            stars: 5,
            gems: 2
          }}
        />
        {/* AR/VR Video Modal */}
        {showARVRVideo && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-2xl w-full flex flex-col items-center">
              <h2 className="text-xl font-bold mb-4 text-gradient">360° AR/VR Experience</h2>
              <video controls autoPlay className="w-full rounded-xl mb-4" style={{ maxHeight: '60vh' }}>
                <source src={arvrVideoPath} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <Button onClick={() => setShowARVRVideo(false)} className="btn-bedtime bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl px-6 py-2 mt-2">Close</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reader;
