import React from 'react';
import {
    Box,
    Flex,
    HStack,
    Text,
    Image,
    Button,
    CloseButton,
    Drawer,
    For,
    VStack,
    Portal,
} from '@chakra-ui/react';
import { GiHamburgerMenu } from "react-icons/gi";


import reelImg from '../Images/reel.png';
import { FiHome, FiSearch, FiShoppingCart, FiUser } from 'react-icons/fi';

const Navbar = () => {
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
                <HStack spacing={10} gap={8}>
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
                </HStack>
            </Flex>
        </Box>
    );
};

export default Navbar;
