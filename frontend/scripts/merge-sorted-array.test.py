import random

def brute(a, m, b, n):
    a[m:m+n] = b[:n]
    for end in range(m+n-1, 0, -1):
        for i in range(end):
            if a[i] > a[i+1]:
                a[i], a[i+1] = a[i+1], a[i]

def fast(a, m, b, n):
    i, j, k = m-1, n-1, m+n-1
    while j >= 0:
        if i >= 0 and a[i] > b[j]:
            a[k] = a[i]; i -= 1
        else:
            a[k] = b[j]; j -= 1
        k -= 1

random.seed(880088)
for case in range(500):
    m, n = random.randrange(9), random.randrange(9)
    if m+n == 0: continue
    left = sorted(random.randint(-50, 50) for _ in range(m))
    right = sorted(random.randint(-50, 50) for _ in range(n))
    expected = sorted(left + right)
    original = left + [0] * n
    x, y = original[:], original[:]
    brute(x, m, right, n); fast(y, m, right, n)
    assert x == expected, ("brute", case, x, expected)
    assert y == expected, ("optimized", case, y, expected)
print("LeetCode 88: 500 randomized cases passed in Python.")
