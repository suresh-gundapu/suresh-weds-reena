import fs from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

export async function GET() {
  const galleryPath = path.join(process.cwd(), 'public/assets/gallery');
  const categories = ['couples', 'solos', 'friends'];
  let allPhotos = [];

  try {
      categories.forEach(category => {
        const folderPath = path.join(galleryPath, category);
        
        // ఫోల్డర్ ఉంటేనే లోపలికి వెళ్తుంది, లేకపోతే స్కిప్ చేస్తుంది (ఇదే బగ్ ఫిక్స్!)
        if (fs.existsSync(folderPath)) {
          const files = fs.readdirSync(folderPath);
          
          files.forEach(file => {
            // కేవలం ఇమేజ్ ఫైల్స్ మాత్రమే (jpg, jpeg, png, webp, Jpg, PNG etc.)
            if(file.match(/\.(jpe?g|png|webp)$/i)) {
               const heights = [600, 800, 1000];
               const randomHeight = heights[Math.floor(Math.random() * heights.length)];
               
               allPhotos.push({
                 src: `/assets/gallery/${category}/${file}`,
                 category: category,
                 width: 800,
                 height: randomHeight
               });
            }
          });
        } else {
             console.log(`Folder not found, skipping: ${folderPath}`);
        }
      });

      // ఫోటోల ఆర్డర్ షఫుల్
      const shuffledPhotos = allPhotos.sort(() => 0.5 - Math.random());
      
      return NextResponse.json(shuffledPhotos);

  } catch (error) {
      console.error("API Gallery Error:", error);
      // ఎర్రర్ వచ్చినా సైట్ క్రాష్ అవ్వకుండా ఎంప్టీ ఎరే ఇస్తుంది
      return NextResponse.json([]); 
  }
}