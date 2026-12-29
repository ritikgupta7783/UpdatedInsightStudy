import random

def brute(nums, val):
    i = 0
    while i < len(nums):
        if nums[i] == val:
            nums.pop(i)
        else:
            i += 1
    return len(nums)

def optimized(nums, val):
    write = 0
    for read in range(len(nums)):
        if nums[read] != val:
            nums[write] = nums[read]
            write += 1
    return write

def check(fn, values, val):
    nums = values[:]
    expected = sorted(x for x in values if x != val)
    k = fn(nums, val)
    assert k == len(expected), (values, val, k, expected)
    assert sorted(nums[:k]) == expected, (values, val, nums, k, expected)

for fn in (brute, optimized):
    for values, val in [([], 0), ([1], 1), ([1], 2), ([3, 2, 2, 3], 3),
                        ([0, 1, 2, 2, 3, 0, 4, 2], 2), ([5, 5, 5], 5)]:
        check(fn, values, val)
    rng = random.Random(27)
    for _ in range(500):
        values = [rng.randrange(51) for _ in range(rng.randrange(101))]
        check(fn, values, rng.randrange(101))
print("Python tests passed: fixed + 500 random cases per approach.")