# Week 1 task

## Part 1

I ran the following command to compile the program to an executable named "code" using gcc:

```bash
$ gcc -o code code.c
```

To confirm that it works, I ran the executable using the following command:

```
$ code
```

Which gave me the following output:

```
The value of num is: 287454020
The value of msg is: Hello there!
```

## Part 2

I used the readelf utility on the executable by running the following command:

```
$ readelf -h code
```

Which gave me the following output:

```
ELF Header:
  Magic:   7f 45 4c 46 02 01 01 00 00 00 00 00 00 00 00 00 
  Class:                             ELF64
  Data:                              2's complement, little endian
  Version:                           1 (current)
  OS/ABI:                            UNIX - System V
  ABI Version:                       0
  Type:                              DYN (Position-Independent Executable file)
  Machine:                           Advanced Micro Devices X86-64
  Version:                           0x1
  Entry point address:               0x1040
  Start of program headers:          64 (bytes into file)
  Start of section headers:          14056 (bytes into file)
  Flags:                             0x0
  Size of this header:               64 (bytes)
  Size of program headers:           56 (bytes)
  Number of program headers:         15
  Size of section headers:           64 (bytes)
  Number of section headers:         31
  Section header string table index: 30
```

From the following part of the output, we can see that the executable is an ELF file:

```
  Class:                             ELF64
```

From the following part of the output, we can see that the executable is compiled
for the x86-64 architecture:

```
  Machine:                           Advanced Micro Devices X86-64
```

From the following part of the output, we can see that the executable is compiled
for UNIX-like operating systems:

```
  OS/ABI:                            UNIX - System V
```

From the following part of the output, we can see that the executable is compiled
for a little-endian system:

```
  Data:                              2's complement, little endian
```

## Part 3

I used the readelf utility to show information about symbols in the file, by running the following command:

```
$ readelf -s code
```

Which gave me the following output:

```
Symbol table '.dynsym' contains 7 entries:
   Num:    Value          Size Type    Bind   Vis      Ndx Name
     0: 0000000000000000     0 NOTYPE  LOCAL  DEFAULT  UND 
     1: 0000000000000000     0 FUNC    GLOBAL DEFAULT  UND _[...]@GLIBC_2.34 (2)
     2: 0000000000000000     0 NOTYPE  WEAK   DEFAULT  UND _ITM_deregisterT[...]
     3: 0000000000000000     0 FUNC    GLOBAL DEFAULT  UND [...]@GLIBC_2.2.5 (3)
     4: 0000000000000000     0 NOTYPE  WEAK   DEFAULT  UND __gmon_start__
     5: 0000000000000000     0 NOTYPE  WEAK   DEFAULT  UND _ITM_registerTMC[...]
     6: 0000000000000000     0 FUNC    WEAK   DEFAULT  UND [...]@GLIBC_2.2.5 (3)

Symbol table '.symtab' contains 38 entries:
   Num:    Value          Size Type    Bind   Vis      Ndx Name
     0: 0000000000000000     0 NOTYPE  LOCAL  DEFAULT  UND 
     1: 0000000000000000     0 FILE    LOCAL  DEFAULT  ABS Scrt1.o
     2: 00000000000021a8    32 OBJECT  LOCAL  DEFAULT   19 __abi_tag
     3: 0000000000000000     0 FILE    LOCAL  DEFAULT  ABS crtbeginS.o
     4: 0000000000001070     0 FUNC    LOCAL  DEFAULT   12 deregister_tm_clones
     5: 00000000000010a0     0 FUNC    LOCAL  DEFAULT   12 register_tm_clones
     6: 00000000000010e0     0 FUNC    LOCAL  DEFAULT   12 __do_global_dtors_aux
     7: 000000000000402d     1 OBJECT  LOCAL  DEFAULT   26 completed.0
     8: 0000000000003dd8     0 OBJECT  LOCAL  DEFAULT   21 __do_global_dtor[...]
     9: 0000000000001130     0 FUNC    LOCAL  DEFAULT   12 frame_dummy
    10: 0000000000003dd0     0 OBJECT  LOCAL  DEFAULT   20 __frame_dummy_in[...]
    11: 0000000000000000     0 FILE    LOCAL  DEFAULT  ABS code.c
    12: 0000000000000000     0 FILE    LOCAL  DEFAULT  ABS crtendS.o
    13: 00000000000020d8     0 OBJECT  LOCAL  DEFAULT   16 __FRAME_END__
    14: 0000000000000000     0 FILE    LOCAL  DEFAULT  ABS 
    15: 0000000000003de0     0 OBJECT  LOCAL  DEFAULT   22 _DYNAMIC
    16: 0000000000002038     0 NOTYPE  LOCAL  DEFAULT   15 __GNU_EH_FRAME_HDR
    17: 0000000000003fe8     0 OBJECT  LOCAL  DEFAULT   24 _GLOBAL_OFFSET_TABLE_
    18: 0000000000004018     4 OBJECT  GLOBAL DEFAULT   25 num
    19: 0000000000000000     0 FUNC    GLOBAL DEFAULT  UND __libc_start_mai[...]
    20: 0000000000000000     0 NOTYPE  WEAK   DEFAULT  UND _ITM_deregisterT[...]
    21: 0000000000004008     0 NOTYPE  WEAK   DEFAULT   25 data_start
    22: 000000000000402d     0 NOTYPE  GLOBAL DEFAULT   25 _edata
    23: 0000000000001180     0 FUNC    GLOBAL HIDDEN    13 _fini
    24: 0000000000000000     0 FUNC    GLOBAL DEFAULT  UND printf@GLIBC_2.2.5
    25: 0000000000004008     0 NOTYPE  GLOBAL DEFAULT   25 __data_start
    26: 0000000000000000     0 NOTYPE  WEAK   DEFAULT  UND __gmon_start__
    27: 0000000000004010     0 OBJECT  GLOBAL HIDDEN    25 __dso_handle
    28: 0000000000002000     4 OBJECT  GLOBAL DEFAULT   14 _IO_stdin_used
    29: 0000000000004030     0 NOTYPE  GLOBAL DEFAULT   26 _end
    30: 0000000000001040    38 FUNC    GLOBAL DEFAULT   12 _start
    31: 000000000000402d     0 NOTYPE  GLOBAL DEFAULT   26 __bss_start
    32: 0000000000001139    69 FUNC    GLOBAL DEFAULT   12 main
    33: 0000000000004030     0 OBJECT  GLOBAL HIDDEN    25 __TMC_END__
    34: 0000000000000000     0 NOTYPE  WEAK   DEFAULT  UND _ITM_registerTMC[...]
    35: 0000000000000000     0 FUNC    WEAK   DEFAULT  UND __cxa_finalize@G[...]
    36: 0000000000001000     0 FUNC    GLOBAL HIDDEN    10 _init
    37: 0000000000004020    13 OBJECT  GLOBAL DEFAULT   25 msg
```

## Part 4

From the following part of the symbols output, we can see that the starting address
of main is 0x1139 (Value), and that it occupies 69 bytes (Size):

```
   Num: Value             Size Type    Bind   Vis      Ndx Name
    32: 0000000000001139    69 FUNC    GLOBAL DEFAULT   12 main
```

## Part 5

To shown the bytes of main in the ELF file, I ran the following hexdump command,
using the `-s` option to specify a starting address of 0x1139, and using the `-n`
option to specify a length of 69 bytes:

```
$ hexdump -C -s 0x1139 -n 69 code
```

Which gave me the following output:

```
00001139  55 48 89 e5 8b 05 d5 2e  00 00 48 8d 15 ba 0e 00  |UH........H.....|
00001149  00 89 c6 48 89 d7 b8 00  00 00 00 e8 d7 fe ff ff  |...H............|
00001159  48 8d 15 c0 2e 00 00 48  8d 05 b6 0e 00 00 48 89  |H......H......H.|
00001169  d6 48 89 c7 b8 00 00 00  00 e8 b9 fe ff ff b8 00  |.H..............|
00001179  00 00 00 5d c3                                    |...].|
0000117e
```

## Part 6

From the following parts of the symbols output, we can see that the size of num
is 4 bytes, and that the size of msg is 13 bytes:

```
   Num:    Value          Size Type    Bind   Vis      Ndx Name
    18: 0000000000004018     4 OBJECT  GLOBAL DEFAULT   25 num
    37: 0000000000004020    13 OBJECT  GLOBAL DEFAULT   25 msg
```

## Part 7

I modified the C program so that it outputs the addresses of num and msg, and shows
the values of their bytes:

```c
#include <stdio.h>

int num = 0x11223344;
char msg[] = "Hello there!";

int main() {

    // Output the address of num
    printf("The address of num is: %p\n", &num);
    
    // Output the 4 bytes at num 
    printf("The 4 bytes at num are:");
    for (int i = 0; i < 4; i++) {
      printf(" %02x", ((unsigned char*)(&num))[i]);
    }
    printf("\n");
    
    // Output the address of msg
    printf("The address of msg is: %p\n", msg);

    // Output the 13 bytes at msg
    printf("The 13 bytes at msg are:");
    for (int i = 0; i < 13; i++) {
      printf(" %02x", ((unsigned char*)(msg))[i]);
    }
    printf("\n");

    return 0;
}
```

Note the following:

- I used the "%p" format specifier to format addresses.
- I used the "%02x" format specifier to show the value of each byte in hexadecimal.
- I hard-coded the lengths 4 and 13, but could have used `sizeof num` and `sizeof msg` instead.
- To get each byte of num and msg, I used a loop from their starting addresses,
  incrementing by one byte.

## Part 8

I used the following commands to compile and run the new program:

```
$ gcc -o code code.c
$ code
```

Which gave me the following output:

```
The address of num is: 0x585b3f0f8020
The 4 bytes at num are: 44 33 22 11
The address of msg is: 0x585b3f0f8028
The 13 bytes at msg are: 48 65 6c 6c 6f 20 74 68 65 72 65 21 00
```

This output is what we would expect:

- The value of num is 287454020, which is 0x11223344, so num is composed of the four bytes 0x11, 0x22, 0x33, and 0x44.
  But because we're using a little-endian system
  they're stored in reverse order, so we would expect to see them in the order
  0x44, 0x33, 0x22, 0x11, which indeed we do.

- The 13 bytes of msg contain the ASCII codes of the 12 characters in "Hello there!", followed by the value of the null terminator. Note that the 13 bytes are stored in regular order, not reverse order, because msg is an array of individual bytes, not a single unit of 13 bytes. Each individual byte in the array is stored in reverse order, but because it's just one byte that makes no difference.
