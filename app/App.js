import React,{useRef,useState,useEffect,useCallback} from 'react';
import {View,StyleSheet,StatusBar,BackHandler,Text,TouchableOpacity,ActivityIndicator,Linking} from 'react-native';
import {WebView} from 'react-native-webview';
const HOME='https://xiang97417.github.io/life-sim/';
export default function App(){
 const webRef=useRef(null);const[canGoBack,setCanGoBack]=useState(false);
 const[failed,setFailed]=useState(false);const[loading,setLoading]=useState(true);const[key,setKey]=useState(0);
 useEffect(()=>{const sub=BackHandler.addEventListener('hardwareBackPress',()=>{
   if(canGoBack&&webRef.current){webRef.current.goBack()}else{BackHandler.exitApp()}return true});
  return()=>sub.remove()},[canGoBack]);
 const retry=()=>{setFailed(false);setLoading(true);setKey(k=>k+1)};
 return(<View style={styles.root}><StatusBar barStyle="light-content" backgroundColor="#0b141a"/>
 {failed?(<View style={styles.center}><Text style={styles.title}>連不上模擬人生</Text>
  <Text style={styles.sub}>檢查一下網路，再試一次</Text>
  <TouchableOpacity style={styles.btn} onPress={retry}><Text style={styles.btnText}>重新載入</Text></TouchableOpacity></View>)
 :(<WebView key={key} ref={webRef} source={{uri:HOME}} style={styles.web}
   javaScriptEnabled domStorageEnabled cacheEnabled androidLayerType="hardware" textZoom={100}
   onNavigationStateChange={s=>setCanGoBack(s.canGoBack)}
   onLoadStart={()=>setLoading(true)} onLoadEnd={()=>setLoading(false)}
   onError={()=>{setFailed(true);setLoading(false)}}
   onHttpError={e=>{if(e.nativeEvent.statusCode>=500){setFailed(true);setLoading(false)}}}
   onShouldStartLoadWithRequest={req=>{const url=req.url||'';
     if(url.startsWith('https://xiang97417.github.io')||url.startsWith('about:')||url.startsWith('data:')||url.startsWith('blob:'))return true;
     if((url.startsWith('http://')||url.startsWith('https://'))&&(req.navigationType==='click'||req.isTopFrame)){Linking.openURL(url).catch(()=>{});return false}
     return true}}/>)}
 {loading&&!failed&&(<View style={styles.loading} pointerEvents="none"><ActivityIndicator size="large" color="#00a884"/></View>)}
 </View>)}
const styles=StyleSheet.create({root:{flex:1,backgroundColor:'#0b141a'},web:{flex:1,backgroundColor:'#0b141a'},
 center:{flex:1,alignItems:'center',justifyContent:'center',padding:32},
 title:{color:'#e9edef',fontSize:20,fontWeight:'700',marginBottom:8},sub:{color:'#8696a0',fontSize:14,marginBottom:24},
 btn:{backgroundColor:'#00a884',paddingHorizontal:28,paddingVertical:12,borderRadius:999},
 btnText:{color:'#fff',fontSize:16,fontWeight:'600'},
 loading:{position:'absolute',top:0,left:0,right:0,bottom:0,alignItems:'center',justifyContent:'center'}});
