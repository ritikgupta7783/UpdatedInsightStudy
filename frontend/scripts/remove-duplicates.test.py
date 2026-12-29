import random

def brute(nums):
    i = 0
    while i + 1 < len(nums):
        if nums[i] == nums[i + 1]:
            nums.pop(i + 1)
        else:
            i += 1
    return len(nums)

def optimized(nums):
    if not nums:
        return 0
    write = 1
    for read in range(1, len(nums)):
        if nums[read] != nums[write - 1]:
            nums[write] = nums[read]
            write += 1
    return write

def check(fn, values):
    nums = values[:]
    expected = list(dict.fromkeys(values))
    k = fn(nums)
    assert k == len(expected), (values, k, expected)
    assert nums[:k] == expected, (values, nums, k, expected)

for fn in (brute, optimized):
    for values in ([1], [1, 1], [1, 2, 3], [1, 1, 2],
                   [0, 0, 1, 1, 1, 2, 2, 3, 3, 4],
                   [-100, -100, -1, 0, 0, 100], [7] * 50):
        check(fn, list(values))
    rng = random.Random(26)
    for _ in range(500):
        values = sorted(rng.randrange(-100, 101) for _ in range(rng.randrange(1, 201)))
        check(fn, values)
    check(fn, [])
    if fn is optimized:
        check(fn, [i // 300 for i in range(30000)])
print("Python Remove Duplicates tests passed: fixed + 500 randomized sorted arrays per approach.")