IMAGES FOLDER — put your photos for the log here.

SUGGESTED FILENAMES (lowercase, no spaces, use dashes):
  eats-mon.jpg ... eats-sun.jpg            one photo per meal entry
  activities-mon.jpg ... activities-sun.jpg  one photo per workout entry
  (extra meals: eats-mon-lunch.jpg, etc.)

RECOMMENDED WEB SIZES:
  - Width about 800-1200 px (cards display at about 400 px; extra helps sharp screens).
  - Aspect ratio 4:3 (cards crop to 4:3).
  - JPG for photos, PNG for screenshots/graphics. Aim for under 200 KB each
    (export "for web" or use squoosh.app). Phone photos are often 3-5 MB — shrink them.

HOW TO USE A PHOTO:
  In eats.html or activities.html, find the striped <div class="card-image" ...>
  inside a card and replace it with the <img> line shown in the comment above it:
    <img src="images/eats-mon.jpg" alt="bowl of oatmeal topped with blueberries">

ALT TEXT (required for accessibility!):
  Every <img> needs an alt attribute that describes what is in the photo in a short
  sentence, as if telling a friend who can't see it. Don't write "image of..." or the
  filename. Leave alt="" ONLY for purely decorative images.
