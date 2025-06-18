import React, { useState } from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import {
    Box,
    Flex,
    HStack,
    Text,
    Image,
    Button,
    CloseButton,
    Drawer,
    PinInput,
    For,
    VStack,
    Portal,
    Span,
} from '@chakra-ui/react';
import {

    Dialog,

} from "@chakra-ui/react"
import { GiHamburgerMenu } from "react-icons/gi";


import reelImg from '../Images/reel.png';
import { FiHome, FiSearch, FiShoppingCart, FiUser } from 'react-icons/fi';

const Navbar = () => {
    const [phone, setPhone] = useState('')
    const [isOtpOpen, setIsOtpOpen] = useState(false);

    const [isLoginOpen, setIsLoginOpen] = useState(false);



    return (
        <Box
            as="nav"
            w="100vw"               // Full viewport width
            h="80px"
            bg="#E7DAC2"
            position="fixed"
            top="0"
            left="0"                // Ensure it's flush to left
            zIndex="1000"
            m="0"
            p="0"
            px={4} py={2}
        >
            <HStack wrap="wrap" display={{ base: 'flex', md: 'none', lg: 'none' }} px={4} py={2}>


                <For each={["start"]}>
                    {(placement) => (
                        <Drawer.Root key={placement} placement={placement} >
                            <Drawer.Trigger asChild>
                                <Button variant='plain' size="md">
                                    <GiHamburgerMenu />
                                </Button>
                            </Drawer.Trigger>
                            <Portal>
                                <Drawer.Backdrop />
                                <Drawer.Positioner>
                                    <Drawer.Content
                                        roundedTop={placement === "bottom" ? "l3" : undefined}
                                        roundedBottom={placement === "top" ? "l3" : undefined}
                                        background='#E7DAC2'
                                    >
                                        <Drawer.Header background='#E7DAC2'>
                                            <Drawer.Title><Box bg="gray.400" w="100px" h="30px" borderRadius="lg" /></Drawer.Title>
                                        </Drawer.Header>
                                        <Drawer.Body background='#E7DAC2' >
                                            <VStack gap={8} align='flex-start' p='20px'>
                                                <Flex align="center" gap={2}>
                                                    <FiHome />
                                                    <Text fontSize="16px" fontWeight='medium'>Home</Text>
                                                </Flex>

                                                <Flex align="center" gap={2}>
                                                    <FiSearch />
                                                    <Text fontSize="16px" fontWeight='medium' >Search</Text>
                                                </Flex>

                                                <Flex align="center" gap={2}>
                                                    <Image src={reelImg} w="20px" alt="Reels" />
                                                    <Text fontSize="16px" fontWeight='medium' >Reels</Text>
                                                </Flex>

                                                <Flex align="center" gap={2}>
                                                    <FiShoppingCart />
                                                    <Text fontSize="16px" fontWeight='medium' >Cart</Text>
                                                </Flex>

                                                <Flex align="center" gap={2}>
                                                    <FiUser />
                                                    <Text fontSize="16px" fontWeight='medium' >Login</Text>
                                                </Flex>
                                            </VStack>
                                        </Drawer.Body>

                                        <Drawer.CloseTrigger asChild >
                                            <CloseButton size="md" mt='5px' />
                                        </Drawer.CloseTrigger>
                                    </Drawer.Content>
                                </Drawer.Positioner>
                            </Portal>
                        </Drawer.Root>
                    )}
                </For>
            </HStack>
            <Flex
                h="100%"
                align="center"
                justify="space-between"
                maxW="1200px"
                mx="auto"
                px={{ base: 4, md: 12 }}
                display={{ base: 'none', md: 'flex', lg: 'flex' }}
            >
                {/* Logo or Placeholder */}
                <Box bg="gray.400" w="100px" h="30px" borderRadius="lg" />

                {/* Navigation Items */}
                <HStack spacing={10} gap={8} cursor='pointer'>
                    <Flex align="center" gap={2}>
                        <FiHome />
                        <Text fontSize="16px" color='black'>Home</Text>
                    </Flex>

                    <Flex align="center" gap={2}>
                        <FiSearch />
                        <Text fontSize="16px" color='black' >Search</Text>
                    </Flex>

                    <Flex align="center" gap={2}>
                        <Image src={reelImg} w="20px" alt="Reels" />
                        <Text fontSize="16px" color='black' >Reels</Text>
                    </Flex>

                    <Flex align="center" gap={2}>
                        <FiShoppingCart />
                        <Text fontSize="16px" color='black' >Cart</Text>
                    </Flex>

                    <Flex align="center" gap={2}>



                        {/* <For each={["center"]}>
                            {(placement) => (
                                <Dialog.Root
                                    key={placement}
                                    placement={placement}
                                    motionPreset="slide-in-bottom"
                                    open={isLoginOpen} onOpenChange={(e) => setIsLoginOpen(e.open)}

                                >
                                    <Dialog.Trigger asChild>

                                        <HStack fontSize="16px" color="black" cursor="pointer" onClick={() => setIsLoginOpen(true)}>
                                            <FiUser />
                                            <Text>Login</Text>
                                        </HStack>
                                    </Dialog.Trigger>
                                    <Portal  >
                                        <Dialog.Backdrop />
                                        <Dialog.Positioner >
                                            <Dialog.Content h='400px' w='430px' borderRadius='3xl' px='15px' py='15px'>
                                                <Dialog.Header>
                                                    <Dialog.Title fontWeight='semibold' fontSize='32px' >Welcome!</Dialog.Title>


                                                </Dialog.Header>
                                                <Dialog.Body >

                                                    <Text fontSize='md' fontWeight='400' mt='-10px' mb='40px'>Step into serenity with just a tap. Your journey to relaxation awaits.</Text>

                                                    <PhoneInput

                                                        country={'in'}
                                                        value={phone}
                                                        onChange={setPhone}
                                                        inputStyle={{
                                                            width: '300px',
                                                            height: '55px',
                                                            borderRadius: '15px',
                                                            fontSize: '16px',

                                                        }}
                                                        buttonStyle={{

                                                            borderTopLeftRadius: '16px',
                                                            borderBottomLeftRadius: '16px',
                                                            borderRight: 'none',
                                                            background: 'white',

                                                        }}
                                                        enableSearch={true}
                                                        disableDropdown={false} // set to true if you want to lock to only +91
                                                    />

                                                    <Text color='rgba(100, 116, 139, 1)' mt='12px'>You'll receive an OTP on the number above.</Text>

                                                    <VStack mt='40px'>
                                                        <Text alignSelf='center' fontSize='xs' color='rgba(100, 116, 139, 1)' >
                                                            By login you agree to our
                                                            <Span
                                                                style={{ bgGradient: 'linear(to-r, #5B4C2D, #C1A15F' }}
                                                                color="#8D7C4A"
                                                            >Terms & Condition</Span> and   <Span color="#8D7C4A"> Privacy Policy.</Span></Text>
                                                        <Button borderRadius='14px' w='240px' alignSelf='center' h='46px' mt='8px' background="linear-gradient(80deg, rgba(91,76,45,1) 0%, rgba(193,161,95,1) 100%)" color='white' fontWeight='normal' fontSize='13px'
                                                            onClick={() => {
                                                                setIsLoginOpen(false)
                                                                setIsOtpOpen(true)
                                                            }} > Get Verification Code</Button>




                                                    </VStack>

                                                </Dialog.Body>


                                            </Dialog.Content>
                                        </Dialog.Positioner>
                                    </Portal>
                                </Dialog.Root>
                            )}
                        </For>

                        <For each={["center"]}>
                            {(placement) => (
                                <Dialog.Root
                                    key={placement}
                                    placement={placement}
                                    motionPreset="slide-in-bottom"
                                    open={isOtpOpen} onOpenChange={(e) => setIsOtpOpen(e.open)}
                                >
                                    <Dialog.Trigger asChild>

                                    </Dialog.Trigger>
                                    <Portal  >
                                        <Dialog.Backdrop />
                                        <Dialog.Positioner >
                                            <Dialog.Content h='400px' w='430px' borderRadius='3xl' px='15px' py='15px'>
                                                <Dialog.Header>
                                                    <Dialog.Title fontWeight='semibold' fontSize='32px' >OTP Verification</Dialog.Title>


                                                </Dialog.Header>
                                                <Dialog.Body >

                                                    <Text fontSize='sm' fontWeight='400' mt='-10px' >Enter the 4-digit that we have sent to the phone number </Text>
                                                    <Text color='#5B4C2D' fontWeight='semibold'>+91 90XXX XXXXX</Text>


                                                    <VStack mt='5px'>
                                                        <PinInput.Root mt='25px' alignSelf='center' size='lg'>
                                                            <PinInput.HiddenInput />
                                                            <PinInput.Control>
                                                                <PinInput.Input index={0} _placeholder={{ color: 'transparent' }} />

                                                                <PinInput.Input index={1} _placeholder={{ color: 'transparent' }} />

                                                                <PinInput.Input index={2} _placeholder={{ color: 'transparent' }} />

                                                                <PinInput.Input index={3} _placeholder={{ color: 'transparent' }} />
                                                            </PinInput.Control>
                                                        </PinInput.Root>

                                                        <Text color='rgba(100, 116, 139, 1)' mt='12px'>Resend code <Span color='#8D7C4A' >1:58</Span></Text>

                                                        <Button borderRadius='14px' w='240px' alignSelf='center' h='46px' mt='70px' background="linear-gradient(80deg, rgba(91,76,45,1) 0%, rgba(193,161,95,1) 100%)" color='white' fontWeight='normal' fontSize='13px' onClick={() => setIsOtpOpen(false)} >Submit</Button>

                                                    </VStack>

                                                </Dialog.Body>


                                            </Dialog.Content>
                                        </Dialog.Positioner>
                                    </Portal>
                                </Dialog.Root>
                            )}
                        </For> */}
                        <>
                            {/* 🔓 LOGIN DIALOG */}
                            <Dialog.Root open={isLoginOpen} onOpenChange={(e) => setIsLoginOpen(e.open)}>
                                <Dialog.Trigger asChild>


                                    <HStack fontSize="16px" color="black" cursor="pointer" onClick={() => setIsLoginOpen(true)}>
                                        <FiUser />
                                        <Text>Login</Text>
                                    </HStack>
                                </Dialog.Trigger>

                                <Portal  >
                                    <Dialog.Backdrop />
                                    <Dialog.Positioner >
                                        <Dialog.Content h='400px' w='430px' borderRadius='3xl' px='15px' py='15px'>
                                            <Dialog.Header>
                                                <Dialog.Title fontWeight='semibold' fontSize='32px' >Welcome!</Dialog.Title>


                                            </Dialog.Header>
                                            <Dialog.Body >

                                                <Text fontSize='md' fontWeight='400' mt='-10px' mb='40px'>Step into serenity with just a tap. Your journey to relaxation awaits.</Text>

                                                <PhoneInput

                                                    country={'in'}
                                                    value={phone}
                                                    onChange={setPhone}
                                                    inputStyle={{
                                                        width: '300px',
                                                        height: '55px',
                                                        borderRadius: '15px',
                                                        fontSize: '16px',

                                                    }}
                                                    buttonStyle={{

                                                        borderTopLeftRadius: '16px',
                                                        borderBottomLeftRadius: '16px',
                                                        borderRight: 'none',
                                                        background: 'white',

                                                    }}
                                                    enableSearch={true}
                                                    disableDropdown={false} // set to true if you want to lock to only +91
                                                />

                                                <Text color='rgba(100, 116, 139, 1)' mt='12px'>You'll receive an OTP on the number above.</Text>

                                                <VStack mt='40px'>
                                                    <Text alignSelf='center' fontSize='xs' color='rgba(100, 116, 139, 1)' >
                                                        By login you agree to our
                                                        <Span
                                                            style={{ bgGradient: 'linear(to-r, #5B4C2D, #C1A15F' }}
                                                            color="#8D7C4A"
                                                        >Terms & Condition</Span> and   <Span color="#8D7C4A"> Privacy Policy.</Span></Text>
                                                    <Button borderRadius='14px' w='240px' alignSelf='center' h='46px' mt='8px' background="linear-gradient(80deg, rgba(91,76,45,1) 0%, rgba(193,161,95,1) 100%)" color='white' fontWeight='normal' fontSize='13px'
                                                        onClick={() => {
                                                            setIsLoginOpen(false)
                                                            setIsOtpOpen(true)
                                                        }} > Get Verification Code</Button>




                                                </VStack>

                                            </Dialog.Body>


                                        </Dialog.Content>
                                    </Dialog.Positioner>
                                </Portal>
                            </Dialog.Root>

                            {/* 🔐 OTP DIALOG */}
                            <Dialog.Root open={isOtpOpen} onOpenChange={(e) => setIsOtpOpen(e.open)}>
                                {/* <Portal>
                                    <Dialog.Backdrop />
                                    <Dialog.Positioner>
                                        <Dialog.Content>
                                            <Dialog.Header>
                                                <Dialog.Title>OTP Verification</Dialog.Title>
                                            </Dialog.Header>
                                            <Dialog.Body>
                                                <Text>Enter OTP sent to your number</Text>
                                                <VStack mt={4}>
                                                    <PinInput.Root>
                                                        <PinInput.Control>
                                                            <PinInput.Input index={0} />
                                                            <PinInput.Input index={1} />
                                                            <PinInput.Input index={2} />
                                                            <PinInput.Input index={3} />
                                                        </PinInput.Control>
                                                    </PinInput.Root>
                                                    <Button mt={4} onClick={() => setIsOtpOpen(false)}>
                                                        Submit
                                                    </Button>
                                                </VStack>
                                            </Dialog.Body>
                                        </Dialog.Content>
                                    </Dialog.Positioner>
                                </Portal> */}
                                <Portal  >
                                    <Dialog.Backdrop />
                                    <Dialog.Positioner >
                                        <Dialog.Content h='400px' w='430px' borderRadius='3xl' px='15px' py='15px'>
                                            <Dialog.Header>
                                                <Dialog.Title fontWeight='semibold' fontSize='32px' >OTP Verification</Dialog.Title>


                                            </Dialog.Header>
                                            <Dialog.Body >

                                                <Text fontSize='sm' fontWeight='400' mt='-10px' >Enter the 4-digit that we have sent to the phone number </Text>
                                                <Text color='#5B4C2D' fontWeight='semibold'>+91 90XXX XXXXX</Text>


                                                <VStack mt='5px'>
                                                    <PinInput.Root mt='25px' alignSelf='center' size='lg'>
                                                        <PinInput.HiddenInput />
                                                        <PinInput.Control>
                                                            <PinInput.Input index={0} _placeholder={{ color: 'transparent' }} />

                                                            <PinInput.Input index={1} _placeholder={{ color: 'transparent' }} />

                                                            <PinInput.Input index={2} _placeholder={{ color: 'transparent' }} />

                                                            <PinInput.Input index={3} _placeholder={{ color: 'transparent' }} />
                                                        </PinInput.Control>
                                                    </PinInput.Root>

                                                    <Text color='rgba(100, 116, 139, 1)' mt='12px'>Resend code <Span color='#8D7C4A' >1:58</Span></Text>

                                                    <Button borderRadius='14px' w='240px' alignSelf='center' h='46px' mt='70px' background="linear-gradient(80deg, rgba(91,76,45,1) 0%, rgba(193,161,95,1) 100%)" color='white' fontWeight='normal' fontSize='13px' onClick={() => setIsOtpOpen(false)} >Submit</Button>

                                                </VStack>

                                            </Dialog.Body>


                                        </Dialog.Content>
                                    </Dialog.Positioner>
                                </Portal>
                            </Dialog.Root>
                        </>

                    </Flex>
                </HStack>
            </Flex >
        </Box >
    );
};

export default Navbar;
