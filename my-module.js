/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  // if ranges is empty return empty array
  if (!ranges || ranges.length === 0) return [];

  //   First sorting the elements
  ranges.sort((a, b) => a[0] - b[0]);

  //   Take the first array inside marge and after that we added is the condition is matched
  const margeList = [ranges[0]];
  for (let i = 1; i < ranges.length; i++) {
    const last = margeList[margeList.length - 1];
    const current = ranges[i];

    // check if there is diff of the last element of current arr & the adition of threshold+last[1] is greater/equal or not
    if (current[0] <= last[1] + threshold) {
      last[1] = Math.max(current[1], last[1]);
    } else {
      margeList.push(current);
    }
  }
  //   console.log("Testing Purpose");
  return margeList;
};

module.exports = {
  mergeTimeRanges,
};
