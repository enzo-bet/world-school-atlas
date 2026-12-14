// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  university: { n: "Universities", count: 1291, min: 15, person: 0, f: ["City", "Founded by", "Motto", "Member of"] },
  college: { n: "Colleges", count: 190, min: 6, person: 0, f: ["City", "Part of", "Founded by"] },
  school: { n: "Famous schools", count: 531, min: 6, person: 0, f: ["City", "Founded by", "Religion"] },
  educator: { n: "Famous people who were teachers", count: 860, min: 20, person: 1, f: ["Known for", "Field", "Awards"] }
};
