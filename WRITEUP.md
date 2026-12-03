# Task 4 write-up

## Why the session cookie isn't safe for a real app

The session cookie stores the plain username, and the server trusts whatever name the cookie says. Anyone can open their browser's dev tools, change that value to another user's name, and be treated as that person.

A real app would sign or encrypt the session value, or store a random session ID that the server looks up, so the cookie can't be forged. It would also use a password or another proof of identity, since sign-in here only needs a username.