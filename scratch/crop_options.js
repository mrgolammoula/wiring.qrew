const fs = require('fs');
const { spawn } = require('child_process');

// Use python to crop around avatar in option A, B, C and original
const pythonCode = `
from PIL import Image

def crop_avatar(filename, outname):
    path = 'C:/Users/munir/.gemini/antigravity/brain/9ff53dfa-6af4-4559-9af4-35c9df6df063/' + filename
    im = Image.open(path)
    # The avatar is around x: 50 to 250, y: 100 to 300
    # Let's crop x: 80 to 280, y: 150 to 320
    crop = im.crop((80, 150, 320, 340))
    crop.save('C:/Users/munir/.gemini/antigravity/brain/9ff53dfa-6af4-4559-9af4-35c9df6df063/' + outname)
    print('Cropped', outname, crop.size)

crop_avatar('avatar_current_state.png', 'crop_avatar_current.png')
crop_avatar('avatar_option_A_vertical_pills.png', 'crop_avatar_option_A.png')
crop_avatar('avatar_option_B_circles_with_label.png', 'crop_avatar_option_B.png')
crop_avatar('avatar_option_C_clean_circles.png', 'crop_avatar_option_C.png')
`;

fs.writeFileSync('scratch/crop.py', pythonCode);
require('child_process').execSync('python scratch/crop.py', { stdio: 'inherit' });
